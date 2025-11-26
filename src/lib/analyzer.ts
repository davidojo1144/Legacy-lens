import fs from 'fs';
import path from 'path';
import { parse } from '@babel/parser';
import { CodeGraph, FileNode, DependencyEdge } from './types';
import { Octokit } from '@octokit/rest';

// Helper to determine file type based on name/content
function determineType(filename: string, content: string): FileNode['type'] {
  if (filename.includes('components') || /^[A-Z]/.test(path.basename(filename))) return 'component';
  if (filename.includes('hooks') || filename.startsWith('use')) return 'hook';
  if (filename.includes('utils') || filename.includes('lib')) return 'util';
  if (filename.includes('api') || filename.includes('route')) return 'api';
  return 'other';
}

interface FileEntry {
  path: string; // Absolute or unique path
  content: string;
}

function analyzeFiles(files: FileEntry[], rootPath: string): CodeGraph {
  const nodes: FileNode[] = [];
  const edges: DependencyEdge[] = [];

  // Map to store file paths to normalize imports
  // For GitHub, rootPath might be empty or '/', so we normalize accordingly
  const fileMap = new Set(files.map(f => f.path));

  for (const file of files) {
    const content = file.content;
    const filename = path.basename(file.path);
    const relativePath = path.relative(rootPath, file.path).replace(/\\/g, '/'); // Normalize to forward slashes
    
    // Create Node
    nodes.push({
      id: file.path,
      name: relativePath,
      type: determineType(filename, content),
      size: content.split('\n').length,
    });

    try {
      const ast = parse(content, {
        sourceType: 'module',
        plugins: ['typescript', 'jsx'],
        errorRecovery: true
      });

      // Simple AST traversal to find imports
      // @ts-ignore - Babel types are complex, using loose typing for MVP
      ast.program.body.forEach((node: any) => {
        if (node.type === 'ImportDeclaration') {
          const source = node.source.value;
          
          // Resolve import path
          let targetPath = '';
          
          if (source.startsWith('.')) {
            // Node path.resolve works for FS paths, but for virtual paths (GitHub) we need to be careful
            // We'll use path.resolve but treat everything as absolute from root
            const dir = path.dirname(file.path);
            targetPath = path.resolve(dir, source);
            
            // Try extensions
            const extensions = ['', '.ts', '.tsx', '.js', '.jsx'];
            let found = false;
            
            // Helper to check if path exists in map (normalizing slashes)
            const checkPath = (p: string) => fileMap.has(p) || fileMap.has(p.replace(/\\/g, '/'));

            for (const ext of extensions) {
              if (checkPath(targetPath + ext)) {
                targetPath = targetPath + ext;
                found = true;
                break;
              }
            }
            // Handle directory imports (index.ts)
            if (!found) {
               for (const ext of extensions) {
                if (checkPath(path.join(targetPath, 'index' + ext))) {
                  targetPath = path.join(targetPath, 'index' + ext);
                  found = true;
                  break;
                }
              }
            }
          } else if (source.startsWith('@/')) {
             // Handle alias imports (assuming @/ maps to src/)
             // For local: rootPath/src
             // For GitHub: /src (assuming rootPath is /)
             const srcPath = path.join(rootPath, 'src'); 
             const relativeImport = source.substring(2);
             targetPath = path.join(srcPath, relativeImport);
          }

          // Normalize targetPath for comparison
          if (fileMap.has(targetPath)) {
            edges.push({
              source: file.path,
              target: targetPath,
              type: 'static'
            });
          }
        }
      });
    } catch (e) {
      console.warn(`Failed to parse ${file.path}:`, e);
    }
  }

  return { nodes, edges };
}

function getAllFiles(dirPath: string, arrayOfFiles: string[] = []) {
  const files = fs.readdirSync(dirPath);

  files.forEach(function(file) {
    if (fs.statSync(dirPath + "/" + file).isDirectory()) {
      if (file !== 'node_modules' && file !== '.next' && file !== '.git') {
        getAllFiles(dirPath + "/" + file, arrayOfFiles);
      }
    } else {
      if (file.match(/\.(ts|tsx|js|jsx)$/)) {
        arrayOfFiles.push(path.join(dirPath, "/", file));
      }
    }
  });

  return arrayOfFiles;
}

export async function analyzeDirectory(rootPath: string): Promise<CodeGraph> {
  const filePaths = getAllFiles(rootPath);
  const files: FileEntry[] = filePaths.map(f => ({
    path: path.resolve(f),
    content: fs.readFileSync(f, 'utf-8')
  }));
  
  return analyzeFiles(files, rootPath);
}

export async function analyzeGithubRepo(owner: string, repo: string): Promise<CodeGraph> {
  // Use GitHub token if available (from environment variable)
  const githubToken = process.env.GITHUB_TOKEN;
  
  const octokit = new Octokit({
    auth: githubToken,
  });
  
  try {
    // 1. Get the default branch first
    const { data: repoData } = await octokit.repos.get({
      owner,
      repo,
    });
    
    const defaultBranch = repoData.default_branch || 'main';
    
    // 2. Get the tree recursively
    const { data: treeData } = await octokit.git.getTree({
      owner,
      repo,
      tree_sha: defaultBranch,
      recursive: 'true'
    });

    // Filter for ts/js files
    const codeFiles = treeData.tree.filter(item => 
      item.type === 'blob' && 
      item.path && 
      /\.(ts|tsx|js|jsx)$/.test(item.path) &&
      !item.path.includes('node_modules') &&
      !item.path.includes('.next')
    ).slice(0, 20); // Limit to 20 files for demo performance

    const files: FileEntry[] = [];

    // 2. Fetch content for each file
    await Promise.all(codeFiles.map(async (file) => {
      if (!file.path || !file.sha) return;
      
      try {
        const { data } = await octokit.git.getBlob({
          owner,
          repo,
          file_sha: file.sha
        });

        // Decode base64 content
        const content = Buffer.from(data.content, 'base64').toString('utf-8');
        
        // Use a virtual absolute path for consistency
        // e.g. /src/components/Button.tsx
        files.push({
          path: path.resolve('/', file.path), 
          content
        });
      } catch (e) {
        console.error(`Failed to fetch ${file.path}`, e);
      }
    }));

    return analyzeFiles(files, '/');
  } catch (error: unknown) {
    // Provide helpful error messages
    if (error && typeof error === 'object' && 'status' in error) {
      const httpError = error as { status: number; message?: string };
      
      if (httpError.status === 403) {
        throw new Error(
          'GitHub API rate limit exceeded. To analyze GitHub repositories, please set a GITHUB_TOKEN environment variable. ' +
          'Get your token at: https://github.com/settings/tokens'
        );
      } else if (httpError.status === 404) {
        throw new Error(`Repository not found: ${owner}/${repo}. Make sure it exists and is public.`);
      }
    }
    
    throw error;
  }
}
