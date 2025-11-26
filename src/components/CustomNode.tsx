import React, { memo } from 'react';
import { Handle, Position, NodeProps } from '@xyflow/react';
import { FileCode, Box, FileType, Server, Layout } from 'lucide-react';
import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';
import { motion } from 'framer-motion';

const getIcon = (type: string) => {
  switch (type) {
    case 'component': return <Layout className="w-4 h-4 text-blue-400" />;
    case 'hook': return <Box className="w-4 h-4 text-purple-400" />;
    case 'util': return <FileCode className="w-4 h-4 text-emerald-400" />;
    case 'api': return <Server className="w-4 h-4 text-orange-400" />;
    default: return <FileType className="w-4 h-4 text-gray-400" />;
  }
};

interface NodeData extends Record<string, unknown> {
  label: string;
  type: string;
  size: number;
}

const CustomNode = ({ data, selected }: NodeProps) => {
  const { label, type, size } = data as NodeData;

  return (
    <motion.div
      initial={{ scale: 0.8, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      whileHover={{ scale: 1.05 }}
      transition={{ type: 'spring', stiffness: 300, damping: 20 }}
      className={twMerge(
        "relative min-w-[200px] rounded-xl border transition-all duration-300 group",
        "bg-neutral-900/80 backdrop-blur-md",
        selected 
          ? "border-blue-500 shadow-[0_0_20px_rgba(59,130,246,0.3)] scale-105" 
          : "border-white/10 hover:border-white/20 hover:shadow-lg"
      )}
    >
      {/* Animated Gradient Glow Effect */}
      <motion.div 
        className={clsx(
          "absolute inset-0 rounded-xl transition-opacity duration-500",
          selected ? "opacity-100" : "group-hover:opacity-20"
        )}
        animate={{
          background: [
            `radial-gradient(circle at 0% 0%, ${
              type === 'component' ? 'rgba(59,130,246,0.15)' :
              type === 'api' ? 'rgba(249,115,22,0.15)' :
              'rgba(255,255,255,0.05)'
            } 0%, transparent 70%)`,
            `radial-gradient(circle at 100% 100%, ${
              type === 'component' ? 'rgba(59,130,246,0.15)' :
              type === 'api' ? 'rgba(249,115,22,0.15)' :
              'rgba(255,255,255,0.05)'
            } 0%, transparent 70%)`,
            `radial-gradient(circle at 0% 0%, ${
              type === 'component' ? 'rgba(59,130,246,0.15)' :
              type === 'api' ? 'rgba(249,115,22,0.15)' :
              'rgba(255,255,255,0.05)'
            } 0%, transparent 70%)`,
          ],
        }}
        transition={{
          duration: 3,
          repeat: Infinity,
          ease: 'linear',
        }}
      />

      {/* Pulsing border effect */}
      {selected && (
        <motion.div
          className="absolute inset-0 rounded-xl border-2 border-blue-500"
          animate={{
            opacity: [0.5, 1, 0.5],
            scale: [1, 1.02, 1],
          }}
          transition={{
            duration: 2,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        />
      )}

      <div className="relative p-3 flex items-center gap-3">
        <motion.div 
          className={clsx(
            "p-2 rounded-lg border border-white/5 shadow-inner",
            "bg-gradient-to-br from-white/5 to-transparent"
          )}
          whileHover={{ rotate: 360 }}
          transition={{ duration: 0.6 }}
        >
          {getIcon(type)}
        </motion.div>
        
        <div className="flex flex-col min-w-0">
          <motion.span 
            className="text-sm font-medium text-gray-200 truncate leading-tight"
            animate={{
              opacity: selected ? [1, 0.8, 1] : 1,
            }}
            transition={{
              duration: 1.5,
              repeat: selected ? Infinity : 0,
            }}
          >
            {label}
          </motion.span>
          <div className="flex items-center gap-2 mt-0.5">
            <span className="text-[10px] uppercase tracking-wider text-gray-500 font-semibold">
              {type}
            </span>
            <motion.span 
              className="w-0.5 h-0.5 rounded-full bg-gray-600"
              animate={{
                scale: [1, 1.5, 1],
              }}
              transition={{
                duration: 2,
                repeat: Infinity,
              }}
            />
            <span className="text-[10px] text-gray-500">
              {size} lines
            </span>
          </div>
        </div>
      </div>

      {/* Animated Handles */}
      <Handle 
        type="target" 
        position={Position.Left} 
        className="bg-blue-500 w-1.5 h-3 rounded-sm border-none opacity-0 group-hover:opacity-100 transition-opacity" 
      />
      <Handle 
        type="source" 
        position={Position.Right} 
        className="bg-purple-500 w-1.5 h-3 rounded-sm border-none opacity-0 group-hover:opacity-100 transition-opacity" 
      />
    </motion.div>
  );
};

export default memo(CustomNode);
