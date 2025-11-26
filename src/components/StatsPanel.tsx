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
      className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2 sm:gap-3 p-2 sm:p-4 relative"
    >
      {stats.map((stat, index) => {
        const Icon = stat.icon;
        return (
          <motion.div
            key={stat.label}
            variants={itemVariants}
            whileHover={{ 
              scale: 1.08, 
              y: -8,
              rotate: [0, -2, 2, 0],
              transition: { duration: 0.3 }
            }}
            whileTap={{ scale: 0.95 }}
            className={`relative overflow-hidden rounded-lg sm:rounded-xl border ${stat.borderColor} ${stat.bgColor} backdrop-blur-sm p-3 sm:p-4 group cursor-pointer`}
          >
            {/* Animated background gradient */}
            <motion.div 
              className={`absolute inset-0 bg-gradient-to-br ${stat.color} opacity-0 group-hover:opacity-20`}
              animate={{
                backgroundPosition: ['0% 0%', '100% 100%', '0% 0%'],
              }}
              transition={{
                duration: 3,
                repeat: Infinity,
                ease: 'linear',
              }}
            />
            
            {/* Animated glow effect */}
            <motion.div 
              className="absolute -inset-1 bg-gradient-to-r from-transparent via-white/10 to-transparent blur-xl opacity-0 group-hover:opacity-100"
              animate={{
                x: ['-100%', '100%'],
              }}
              transition={{
                duration: 2,
                repeat: Infinity,
                ease: 'linear',
              }}
            />

            {/* Pulsing corner accent */}
            <motion.div
              className={`absolute top-0 right-0 w-20 h-20 bg-gradient-to-br ${stat.color} opacity-10 blur-2xl`}
              animate={{
                scale: [1, 1.5, 1],
                opacity: [0.1, 0.3, 0.1],
              }}
              transition={{
                duration: 2,
                repeat: Infinity,
                delay: index * 0.2,
              }}
            />
            
            <div className="relative flex items-center justify-between">
              <div className="flex-1 min-w-0">
                <motion.p 
                  className="text-[10px] sm:text-xs text-gray-500 font-medium uppercase tracking-wider mb-0.5 sm:mb-1 truncate"
                  animate={{
                    opacity: [0.7, 1, 0.7],
                  }}
                  transition={{
                    duration: 2,
                    repeat: Infinity,
                    delay: index * 0.1,
                  }}
                >
                  {stat.label}
                </motion.p>
                <motion.p
                  initial={{ scale: 0.5, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ 
                    delay: index * 0.1, 
                    type: 'spring' as const, 
                    stiffness: 200,
                    damping: 10,
                  }}
                  whileHover={{
                    scale: 1.1,
                    transition: { duration: 0.2 }
                  }}
                  className="text-xl sm:text-2xl font-black text-white truncate"
                >
                  {stat.value}
                </motion.p>
              </div>
              <motion.div 
                className={`p-2 sm:p-3 rounded-lg bg-gradient-to-br ${stat.color} shadow-lg flex-shrink-0 ml-2`}
                animate={{
                  rotate: [0, 5, -5, 0],
                  scale: [1, 1.05, 1],
                }}
                transition={{
                  duration: 3,
                  repeat: Infinity,
                  delay: index * 0.3,
                }}
                whileHover={{
                  rotate: 360,
                  scale: 1.2,
                  transition: { duration: 0.6 }
                }}
              >
                <Icon className="w-4 h-4 sm:w-5 sm:h-5 text-white" />
              </motion.div>
            </div>

            {/* Animated border */}
            <motion.div
              className={`absolute bottom-0 left-0 h-0.5 bg-gradient-to-r ${stat.color}`}
              initial={{ width: 0 }}
              animate={{ width: '100%' }}
              transition={{ delay: index * 0.1 + 0.3, duration: 0.6, ease: 'easeOut' }}
            />

            {/* Animated particles on hover */}
            <motion.div
              className={`absolute inset-0 opacity-0 group-hover:opacity-100`}
              transition={{ duration: 0.3 }}
            >
              {[...Array(3)].map((_, i) => (
                <motion.div
                  key={i}
                  className={`absolute w-1 h-1 rounded-full bg-gradient-to-r ${stat.color}`}
                  style={{
                    left: `${20 + i * 30}%`,
                    top: '50%',
                  }}
                  animate={{
                    y: [-20, -40, -20],
                    opacity: [0, 1, 0],
                  }}
                  transition={{
                    duration: 1.5,
                    repeat: Infinity,
                    delay: i * 0.2,
                  }}
                />
              ))}
            </motion.div>
          </motion.div>
        );
      })}
    </motion.div>
  );
}
