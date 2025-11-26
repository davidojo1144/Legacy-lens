'use client';

import GraphViewer from "@/components/GraphViewer";
import { GitBranch, Code2, Github } from "lucide-react";
import { motion } from "framer-motion";
import FloatingParticles from "@/components/FloatingParticles";

export default function Home() {
  return (
    <main className="flex h-screen flex-col bg-black text-white overflow-hidden relative">
      {/* Floating Particles */}
      <FloatingParticles />
      
      {/* Animated Background Gradient */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <motion.div 
          className="absolute top-0 left-1/4 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl"
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.1, 0.2, 0.1],
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        />
        <motion.div 
          className="absolute bottom-0 right-1/4 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl"
          animate={{
            scale: [1.2, 1, 1.2],
            opacity: [0.2, 0.1, 0.2],
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: 'easeInOut',
            delay: 1,
          }}
        />
        <motion.div 
          className="absolute top-1/2 left-1/2 w-96 h-96 bg-cyan-500/5 rounded-full blur-3xl"
          animate={{
            scale: [1, 1.5, 1],
            x: [-50, 50, -50],
            y: [-50, 50, -50],
          }}
          transition={{
            duration: 15,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        />
      </div>

      {/* Header */}
      <motion.header 
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ type: 'spring', stiffness: 200, damping: 20 }}
        className="h-14 sm:h-16 border-b border-white/10 bg-black/50 backdrop-blur-xl flex items-center justify-between px-3 sm:px-6 z-10 relative"
      >
        {/* Animated border gradient */}
        <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-blue-500/50 to-transparent" />
        
        <div className="flex items-center gap-2 sm:gap-3">
          <motion.div 
            whileHover={{ rotate: 360, scale: 1.1 }}
            transition={{ duration: 0.6 }}
            className="h-8 w-8 sm:h-10 sm:w-10 rounded-lg sm:rounded-xl bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center shadow-lg shadow-blue-500/25"
          >
            <GitBranch className="h-4 w-4 sm:h-5 sm:w-5 text-white" />
          </motion.div>
          <div>
            <h1 className="text-base sm:text-xl font-black tracking-tight">
              Legacy<span className="bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">Lens</span>
            </h1>
            <p className="text-[8px] sm:text-[10px] text-gray-500 font-medium hidden sm:block">AI-Powered Code Analysis</p>
          </div>
          <motion.span 
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.3, type: 'spring' }}
            className="px-1.5 py-0.5 sm:px-2 rounded-full bg-blue-500/10 text-blue-400 text-[10px] sm:text-xs border border-blue-500/20 font-semibold hidden xs:inline-block"
          >
            v1.0
          </motion.span>
        </div>

        <div className="flex items-center gap-2 sm:gap-4 text-xs sm:text-sm text-gray-400">
          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.4 }}
            className="hidden md:flex items-center gap-2"
          >
            <Code2 className="h-3 w-3 sm:h-4 sm:w-4 text-emerald-400" />
            <span className="font-medium">Analyzing Workspace</span>
          </motion.div>
          <div className="h-3 w-px sm:h-4 bg-white/10 hidden md:block" />
          <motion.a
            href="https://github.com"
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.5 }}
            className="flex items-center gap-1.5 sm:gap-2 text-white hover:text-blue-400 transition-colors px-2 py-1 sm:px-3 sm:py-1.5 rounded-lg hover:bg-white/5"
          >
            <Github className="h-3 w-3 sm:h-4 sm:w-4" />
            <span className="font-medium hidden sm:inline">GitHub</span>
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
