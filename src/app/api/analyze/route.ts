import { NextResponse } from 'next/server';
import { analyzeDirectory, analyzeGithubRepo } from '@/lib/analyzer';
import path from 'path';

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const repoUrl = searchParams.get('repoUrl');

    if (repoUrl) {
      // Parse GitHub URL: https://github.com/owner/repo
      const match = repoUrl.match(/github\.com\/([^/]+)\/([^/]+)/);
      if (!match) {
        return NextResponse.json({ error: 'Invalid GitHub URL' }, { status: 400 });
      }
      const [, owner, repo] = match;
      const graph = await analyzeGithubRepo(owner, repo);
      return NextResponse.json(graph);
    }

    // Default: Analyze local project
    const projectRoot = process.cwd();
    const srcPath = path.join(projectRoot, 'src');
    
    const graph = await analyzeDirectory(srcPath);
    
    return NextResponse.json(graph);
  } catch (error) {
    console.error('Analysis failed:', error);
    return NextResponse.json({ error: 'Failed to analyze project' }, { status: 500 });
  }
}
