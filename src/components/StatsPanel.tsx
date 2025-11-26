'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { FileCode, GitBranch, AlertCircle, TrendingUp, Layers } from 'lucide-react';

interface StatsPanelProps {
  totalFiles: number;
  totalDependencies: number;
  fileTypes: Record<string, number>;
  averageComplexity?: number;
}

export default function StatsPanel({ totalFiles, totalDependencies, fileTypes, averageComplexity }: StatsPanelProps) {
  const stats = [
    {
      icon: FileCode,
      label: 'Total Files',
      value: totalFiles,
      color: 'from-blue-500 to-cyan-500',
      bgColor: 'bg-blue-500/10',
      borderColor: 'border-blue-500/20',
    },
    {
      icon: GitBranch,
      label: 'Dependencies',
      value: totalDependencies,
      color: 'from-purple-500 to-pink-500',
      bgColor: 'bg-purple-500/10',
      borderColor: 'border-purple-500/20',
    },
    {
      icon: Layers,
      label: 'File Types',
      value: Object.keys(fileTypes).length,
      color: 'from-emerald-500 to-teal-500',
      bgColor: 'bg-emerald-500/10',
      borderColor: 'border-emerald-500/20',
    },
    {
      icon: averageComplexity && averageComplexity > 7 ? AlertCircle : TrendingUp,
      label: 'Avg Complexity',
      value: averageComplexity ? averageComplexity.toFixed(1) : 'N/A',
      color: averageComplexity && averageComplexity > 7 ? 'from-red-500 to-orange-500' : 'from-green-500 to-emerald-500',
      bgColor: averageComplexity && averageComplexity > 7 ? 'bg-red-500/10' : 'bg-green-500/10',
      borderColor: averageComplexity && averageComplexity > 7 ? 'border-red-500/20' : 'border-green-500/20',
    },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        type: 'spring' as const,
        stiffness: 300,
        damping: 24,
      },
    },
  };

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2 sm:gap-3 p-2 sm:p-4"
    >
      {stats.map((stat, index) => {
        const Icon = stat.icon;
        return (
          <motion.div
            key={stat.label}
            variants={itemVariants}
            whileHover={{ scale: 1.05, y: -5 }}
            className={`relative overflow-hidden rounded-lg sm:rounded-xl border ${stat.borderColor} ${stat.bgColor} backdrop-blur-sm p-3 sm:p-4 group cursor-pointer`}
          >
            {/* Animated background gradient */}
            <div className={`absolute inset-0 bg-gradient-to-br ${stat.color} opacity-0 group-hover:opacity-10 transition-opacity duration-500`} />
            
            {/* Glow effect */}
            <div className="absolute -inset-1 bg-gradient-to-r from-transparent via-white/5 to-transparent opacity-0 group-hover:opacity-100 blur-xl transition-opacity duration-500" />
            
            <div className="relative flex items-center justify-between">
              <div className="flex-1 min-w-0">
                <p className="text-[10px] sm:text-xs text-gray-500 font-medium uppercase tracking-wider mb-0.5 sm:mb-1 truncate">
                  {stat.label}
                </p>
                <motion.p
                  initial={{ scale: 0.5 }}
                  animate={{ scale: 1 }}
                  transition={{ delay: index * 0.1, type: 'spring' as const, stiffness: 200 }}
                  className="text-xl sm:text-2xl font-black text-white truncate"
                >
                  {stat.value}
                </motion.p>
              </div>
              <div className={`p-2 sm:p-3 rounded-lg bg-gradient-to-br ${stat.color} shadow-lg flex-shrink-0 ml-2`}>
                <Icon className="w-4 h-4 sm:w-5 sm:h-5 text-white" />
              </div>
            </div>

            {/* Animated border */}
            <motion.div
              className={`absolute bottom-0 left-0 h-0.5 bg-gradient-to-r ${stat.color}`}
              initial={{ width: 0 }}
              animate={{ width: '100%' }}
              transition={{ delay: index * 0.1 + 0.3, duration: 0.6, ease: 'easeOut' }}
            />
          </motion.div>
        );
      })}
    </motion.div>
  );
}
