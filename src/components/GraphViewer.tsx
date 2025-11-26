'use client';

import React, { useEffect, useCallback, useState } from 'react';
import {
  ReactFlow,
  useNodesState,
  useEdgesState,
  addEdge,
  Connection,
  Edge,
  Background,
  Controls,
  MiniMap,
  Panel,
  Node,
  Position,
  NodeMouseHandler,
} from '@xyflow/react';
import '@xyflow/react/dist/style.css';
import dagre from 'dagre';
import { CodeGraph, FileNode } from '@/lib/types';
import { Loader2, RefreshCw, X, FileText, Activity, Sparkles } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import CustomNode from './CustomNode';
import StatsPanel from './StatsPanel';
import { ToastContainer } from './Toast';

interface AiInsights {
  summary: string;
  complexityScore: number;
  suggestions: string[];
}

interface Toast {
  id: string;
  message: string;
  type: 'success' | 'error' | 'warning' | 'info';
}

const nodeWidth = 250;
const nodeHeight = 80;

const getLayoutedElements = (nodes: Node[], edges: Edge[]) => {
  const dagreGraph = new dagre.graphlib.Graph();
  dagreGraph.setDefaultEdgeLabel(() => ({}));

  dagreGraph.setGraph({ rankdir: 'LR' });

  nodes.forEach((node) => {
    dagreGraph.setNode(node.id, { width: nodeWidth, height: nodeHeight });
  });

  edges.forEach((edge) => {
    dagreGraph.setEdge(edge.source, edge.target);
  });

  dagre.layout(dagreGraph);

  const newNodes = nodes.map((node) => {
    const nodeWithPosition = dagreGraph.node(node.id);
    return {
      ...node,
      targetPosition: Position.Left,
      sourcePosition: Position.Right,
      position: {
        x: nodeWithPosition.x - nodeWidth / 2,
        y: nodeWithPosition.y - nodeHeight / 2,
      },
    };
  }) as Node[];

  return { nodes: newNodes, edges };
};

export default function GraphViewer() {
  const [nodes, setNodes, onNodesChange] = useNodesState<Node>([]);
  const [edges, setEdges, onEdgesChange] = useEdgesState<Edge>([]);
  const [loading, setLoading] = useState(true);
  const [selectedNodeData, setSelectedNodeData] = useState<FileNode | null>(null);
  const [aiInsights, setAiInsights] = useState<AiInsights | null>(null);
  const [analyzing, setAnalyzing] = useState(false);
  const [repoUrl, setRepoUrl] = useState('');
  const [toasts, setToasts] = useState<Toast[]>([]);
  const [stats, setStats] = useState({
    totalFiles: 0,
    totalDependencies: 0,
    fileTypes: {} as Record<string, number>,
  });

  const nodeTypes = { custom: CustomNode };

  const addToast = useCallback((message: string, type: Toast['type']) => {
    const id = Math.random().toString(36).substring(7);
    setToasts((prev) => [...prev, { id, message, type }]);
  }, []);

  const removeToast = useCallback((id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  const fetchData = useCallback(async () => {
    setLoading(true);
    try {
      const url = repoUrl 
        ? `/api/analyze?repoUrl=${encodeURIComponent(repoUrl)}`
        : '/api/analyze';
      
      const res = await fetch(url);
      
      if (!res.ok) {
        throw new Error(`Failed to fetch: ${res.statusText}`);
      }
      
      const data: CodeGraph = await res.json();

      if (!data.nodes || !data.edges) throw new Error("Invalid data structure");

      // Calculate stats
      const fileTypes: Record<string, number> = {};
      data.nodes.forEach((node) => {
        fileTypes[node.type] = (fileTypes[node.type] || 0) + 1;
      });

      setStats({
        totalFiles: data.nodes.length,
        totalDependencies: data.edges.length,
        fileTypes,
      });

      // Transform to React Flow format
      const initialNodes: Node[] = data.nodes.map((node) => ({
        id: node.id,
        type: 'custom',
        data: { ...node, label: node.name }, 
        position: { x: 0, y: 0 },
      }));

      const initialEdges: Edge[] = data.edges.map((edge, i) => ({
        id: `e${i}`,
        source: edge.source,
        target: edge.target,
        animated: true,
        style: { stroke: '#3b82f6', strokeWidth: 1.5, opacity: 0.4 },
      }));

      const { nodes: layoutedNodes, edges: layoutedEdges } = getLayoutedElements(
        initialNodes,
        initialEdges
      );

      setNodes(layoutedNodes);
      setEdges(layoutedEdges);
      
      addToast(
        `Successfully analyzed ${data.nodes.length} files with ${data.edges.length} dependencies`,
        'success'
      );
    } catch (err) {
      console.error(err);
      const errorMessage = err instanceof Error ? err.message : 'Unknown error occurred';
      addToast(`Analysis failed: ${errorMessage}`, 'error');
    } finally {
      setLoading(false);
    }
  }, [setNodes, setEdges, repoUrl, addToast]);

  useEffect(() => {
    fetchData();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []); 

  const onConnect = useCallback(
    (params: Connection) => setEdges((eds) => addEdge(params, eds)),
    [setEdges],
  );

  const onNodeClick: NodeMouseHandler = useCallback((event, node) => {
    const fileData = node.data as unknown as FileNode;
    setSelectedNodeData(fileData);
    setAiInsights(null); 
  }, []);

  const fetchInsights = async (filePath: string) => {
    setAnalyzing(true);
    setAiInsights(null);
    try {
      const res = await fetch('/api/insights', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ filePath }),
      });
      const data = await res.json();
      setAiInsights(data);
    } catch (err) {
      console.error(err);
    } finally {
      setAnalyzing(false);
    }
  };

  return (
    <div className="h-full w-full relative bg-black flex flex-col overflow-hidden">
      {/* Toast Notifications */}
      <ToastContainer toasts={toasts} onRemove={removeToast} />
      
      {/* Loading Screen with Enhanced Animation */}
      <AnimatePresence>
        {loading && (
          <motion.div 
            initial={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 z-50 flex items-center justify-center bg-black/95 backdrop-blur-xl"
          >
            <div className="flex flex-col items-center gap-6">
              {/* Animated circles */}
              <div className="relative w-24 h-24">
                <motion.div
                  className="absolute inset-0 rounded-full border-4 border-blue-500/30"
                  animate={{
                    scale: [1, 1.2, 1],
                    opacity: [0.3, 0.6, 0.3],
                  }}
                  transition={{
                    duration: 2,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                />
                <motion.div
                  className="absolute inset-0 rounded-full border-4 border-purple-500/30"
                  animate={{
                    scale: [1.2, 1, 1.2],
                    opacity: [0.6, 0.3, 0.6],
                  }}
                  transition={{
                    duration: 2,
                    repeat: Infinity,
                    ease: "easeInOut",
                    delay: 0.5,
                  }}
                />
                <div className="absolute inset-0 flex items-center justify-center">
                  <Loader2 className="h-12 w-12 animate-spin text-blue-500" />
                </div>
              </div>
              
              <div className="text-center space-y-2">
                <motion.p
                  className="text-lg font-bold text-white"
                  animate={{ opacity: [0.5, 1, 0.5] }}
                  transition={{ duration: 2, repeat: Infinity }}
                >
                  Analyzing Codebase
                </motion.p>
                <motion.p
                  className="text-sm text-gray-400 font-medium"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.3 }}
                >
                  Parsing files and building dependency graph...
                </motion.p>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
      
      {/* Stats Panel */}
      {!loading && (
        <motion.div
          initial={{ y: -100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ type: 'spring', stiffness: 200, damping: 20 }}
        >
          <StatsPanel
            totalFiles={stats.totalFiles}
            totalDependencies={stats.totalDependencies}
            fileTypes={stats.fileTypes}
          />
        </motion.div>
      )}
      
      <div className="flex-1 h-full relative">
        <ReactFlow
          nodes={nodes}
          edges={edges}
          nodeTypes={nodeTypes}
          onNodesChange={onNodesChange}
          onEdgesChange={onEdgesChange}
          onConnect={onConnect}
          onNodeClick={onNodeClick}
          fitView
          className="bg-neutral-950"
          minZoom={0.1}
          maxZoom={2}
        >
          <Background color="#222" gap={20} size={1} />
          <Controls className="bg-neutral-900 border-white/10 rounded-lg shadow-xl fill-white hidden sm:flex" />
          <MiniMap 
            nodeColor="#3b82f6" 
            maskColor="rgba(0,0,0, 0.8)"
            className="bg-neutral-900 border-white/10 rounded-lg shadow-xl hidden lg:block"
          />
          <Panel position="top-right" className="flex flex-col sm:flex-row gap-2 sm:gap-3 p-2 bg-neutral-900/80 backdrop-blur-md border border-white/10 rounded-xl shadow-2xl">
            <input 
              type="text" 
              placeholder="github.com/owner/repo" 
              className="bg-black/50 border border-white/10 text-white text-xs px-2 sm:px-3 py-1.5 sm:py-2 rounded-lg w-full sm:w-48 md:w-64 focus:outline-none focus:border-blue-500 transition-colors placeholder:text-gray-600"
              value={repoUrl}
              onChange={(e) => setRepoUrl(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && fetchData()}
            />
            <motion.button 
              onClick={fetchData}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="flex items-center justify-center gap-2 px-3 sm:px-4 py-1.5 sm:py-2 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-500 hover:to-purple-500 text-white rounded-lg text-xs font-medium transition-all shadow-lg hover:shadow-blue-500/25"
            >
              <RefreshCw className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">Analyze</span>
            </motion.button>
          </Panel>
        </ReactFlow>
      </div>

      {/* Details Sidebar */}
      <AnimatePresence mode='wait'>
        {selectedNodeData && (
          <motion.div 
            initial={{ x: 400, opacity: 0, boxShadow: "0 0 0 rgba(0,0,0,0)" }}
            animate={{ x: 0, opacity: 1, boxShadow: "-10px 0 30px rgba(0,0,0,0.5)" }}
            exit={{ x: 400, opacity: 0 }}
            transition={{ type: "spring", stiffness: 300, damping: 30 }}
            className="w-full sm:w-96 border-l border-white/10 bg-neutral-900/95 backdrop-blur-2xl p-4 sm:p-6 absolute right-0 top-0 bottom-0 z-20 overflow-y-auto"
          >
            <div className="flex items-center justify-between mb-8">
              <div className="flex items-center gap-3">
                <div className="p-2 rounded-lg bg-blue-500/10 border border-blue-500/20">
                  <FileText className="h-5 w-5 text-blue-400" />
                </div>
                <div>
                  <h2 className="text-sm font-semibold text-white">File Details</h2>
                  <p className="text-xs text-gray-500">Metadata & AI Analysis</p>
                </div>
              </div>
              <button 
                onClick={() => {
                  setSelectedNodeData(null);
                  setAiInsights(null);
                }}
                className="p-2 rounded-lg hover:bg-white/5 text-gray-400 hover:text-white transition-colors"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="space-y-6">
              <div className="group">
                <label className="text-[10px] font-bold text-gray-500 uppercase tracking-widest mb-2 block">Filename</label>
                <p className="text-sm text-gray-200 font-mono break-all bg-black/30 p-3 rounded-lg border border-white/5 group-hover:border-white/10 transition-colors">
                  {selectedNodeData.name}
                </p>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="bg-white/5 p-4 rounded-xl border border-white/5 hover:bg-white/10 transition-colors">
                  <label className="text-[10px] text-gray-500 uppercase tracking-wider block mb-1">Type</label>
                  <p className="text-sm text-blue-300 font-medium capitalize flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-blue-400 shadow-[0_0_8px_rgba(96,165,250,0.5)]" />
                    {selectedNodeData.type}
                  </p>
                </div>
                <div className="bg-white/5 p-4 rounded-xl border border-white/5 hover:bg-white/10 transition-colors">
                  <label className="text-[10px] text-gray-500 uppercase tracking-wider block mb-1">Size</label>
                  <p className="text-sm text-emerald-300 font-medium flex items-center gap-2">
                    <Activity className="w-3 h-3" />
                    {selectedNodeData.size} lines
                  </p>
                </div>
              </div>

              <div className="pt-6 border-t border-white/10">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-sm font-semibold text-white flex items-center gap-2">
                    <Sparkles className="h-4 w-4 text-purple-400" />
                    AI Insights
                  </h3>
                  {aiInsights && (
                    <span className="text-[10px] px-2 py-0.5 rounded-full bg-purple-500/10 text-purple-300 border border-purple-500/20">
                      Powered by OpenAI
                    </span>
                  )}
                </div>
                
                {!aiInsights && !analyzing && (
                  <button 
                    onClick={() => fetchInsights(selectedNodeData.id)}
                    className="w-full py-3 px-4 bg-linear-to-r from-blue-600 to-purple-600 hover:from-blue-500 hover:to-purple-500 text-white rounded-xl text-sm font-medium transition-all shadow-lg hover:shadow-blue-500/25 active:scale-[0.98] flex items-center justify-center gap-2 group"
                  >
                    <Sparkles className="h-4 w-4 group-hover:animate-pulse" />
                    Generate Analysis
                  </button>
                )}

                {analyzing && (
                  <div className="flex flex-col items-center justify-center py-8 text-gray-400 gap-3 bg-white/5 rounded-xl border border-white/5 border-dashed">
                    <Loader2 className="h-6 w-6 animate-spin text-blue-500" />
                    <span className="text-xs font-medium animate-pulse">Analyzing code structure...</span>
                  </div>
                )}

                {aiInsights && (
                  <motion.div 
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="space-y-4"
                  >
                    <div className="bg-linear-to-br from-blue-500/10 to-purple-500/10 border border-blue-500/20 rounded-xl p-5 relative overflow-hidden">
                      <div className="absolute top-0 right-0 p-3 opacity-10">
                        <Activity className="w-16 h-16" />
                      </div>
                      <div className="flex items-center justify-between mb-3 relative z-10">
                        <span className="text-xs font-bold text-blue-300 uppercase tracking-wider">Complexity Score</span>
                        <span className={`text-lg font-black ${aiInsights.complexityScore > 7 ? 'text-red-400' : 'text-emerald-400'}`}>
                          {aiInsights.complexityScore}<span className="text-sm text-gray-500 font-normal">/10</span>
                        </span>
                      </div>
                      <div className="w-full bg-black/40 h-2 rounded-full overflow-hidden relative z-10">
                        <motion.div 
                          initial={{ width: 0 }}
                          animate={{ width: `${aiInsights.complexityScore * 10}%` }}
                          transition={{ duration: 1, ease: "easeOut" }}
                          className={`h-full rounded-full ${aiInsights.complexityScore > 7 ? 'bg-linear-to-r from-red-500 to-orange-500' : 'bg-linear-to-r from-emerald-500 to-teal-500'}`} 
                        />
                      </div>
                    </div>

                    <div className="bg-white/5 border border-white/10 rounded-xl p-5">
                      <h4 className="text-[10px] font-bold text-gray-500 uppercase tracking-widest mb-3">Summary</h4>
                      <p className="text-sm text-gray-300 leading-relaxed font-light">
                        {aiInsights.summary}
                      </p>
                    </div>

                    <div className="bg-white/5 border border-white/10 rounded-xl p-5">
                      <h4 className="text-[10px] font-bold text-gray-500 uppercase tracking-widest mb-3">Suggestions</h4>
                      <ul className="space-y-3">
                        {aiInsights.suggestions.map((suggestion: string, i: number) => (
                          <li key={i} className="flex gap-3 text-sm text-gray-300 group">
                            <span className="text-blue-400 mt-1 group-hover:text-blue-300 transition-colors">•</span>
                            <span className="font-light">{suggestion}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </motion.div>
                )}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
