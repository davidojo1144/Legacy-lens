export interface FileNode {
  id: string; // Absolute path or relative path
  name: string; // Filename
  type: 'component' | 'hook' | 'util' | 'api' | 'other';
  size: number; // Lines of code
  complexity?: number; // Cyclomatic complexity (placeholder)
}

export interface DependencyEdge {
  source: string; // ID of the file importing
  target: string; // ID of the file being imported
  type: 'static' | 'dynamic';
}

export interface CodeGraph {
  nodes: FileNode[];
  edges: DependencyEdge[];
}
