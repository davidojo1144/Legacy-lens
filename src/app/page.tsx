'use client';

import GraphViewer from "@/components/GraphViewer";
import { Sparkles, GitBranch, Code2, Github } from "lucide-react";
import { motion } from "framer-motion";

export default function Home() {
  return (
    <main className="flex h-screen flex-col bg-black text-white overflow-hidden relative">
      {/* Animated Background Gradient */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }} />
      </div>

      {/* Header */}
      <motion.header 
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ type: 'spring', stiffness: 200, damping: 20 }}
        className="h-16 border-b border-white/10 bg-black/50 backdrop-blur-xl flex items-center justify-between px-6 z-10 relative"
      >
        {/* Animated border gradient */}
        <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-blue-500/50 to-transparent" />
        
        <div className="flex items-center gap-3">
          <motion.div 
            whileHover={{ rotate: 360, scale: 1.1 }}
            transition={{ duration: 0.6 }}
            className="h-10 w-10 rounded-xl bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center shadow-lg shadow-blue-500/25"
          >
            <GitBranch className="h-5 w-5 text-white" />
          </motion.div>
          <div>
            <h1 className="text-xl font-black tracking-tight">
              Legacy<span className="bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">Lens</span>
            </h1>
            <p className="text-[10px] text-gray-500 font-medium">AI-Powered Code Analysis</p>
          </div>
          <motion.span 
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.3, type: 'spring' }}
            className="px-2 py-0.5 rounded-full bg-blue-500/10 text-blue-400 text-xs border border-blue-500/20 font-semibold"
          >
            v1.0 Beta
          </motion.span>
        </div>

        <div className="flex items-center gap-4 text-sm text-gray-400">
          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.4 }}
            className="flex items-center gap-2"
          >
            <Code2 className="h-4 w-4 text-emerald-400" />
            <span className="font-medium">Analyzing Workspace</span>
          </motion.div>
          <div className="h-4 w-px bg-white/10" />
          <motion.a
            href="https://github.com"
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.5 }}
            className="flex items-center gap-2 text-white hover:text-blue-400 transition-colors px-3 py-1.5 rounded-lg hover:bg-white/5"
          >
            <Github className="h-4 w-4" />
            <span className="font-medium">GitHub</span>
          </motion.a>
        </div>
      </motion.header>

      {/* Main Content */}
      <div className="flex-1 relative">
        <GraphViewer />
      </div>
    </main>
  );
}
