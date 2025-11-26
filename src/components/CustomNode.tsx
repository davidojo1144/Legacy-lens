import React, { memo } from 'react';
import { Handle, Position, NodeProps } from '@xyflow/react';
import { FileCode, Box, FileType, Server, Layout } from 'lucide-react';
import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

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
    <div
      className={twMerge(
        "relative min-w-[200px] rounded-xl border transition-all duration-300 group",
        "bg-neutral-900/80 backdrop-blur-md",
        selected 
          ? "border-blue-500 shadow-[0_0_20px_rgba(59,130,246,0.3)] scale-105" 
          : "border-white/10 hover:border-white/20 hover:shadow-lg"
      )}
    >
      {/* Gradient Glow Effect */}
      <div className={clsx(
        "absolute inset-0 rounded-xl opacity-0 transition-opacity duration-500",
        selected ? "opacity-100" : "group-hover:opacity-20"
      )}
      style={{
        background: `radial-gradient(circle at center, ${
          type === 'component' ? 'rgba(59,130,246,0.15)' :
          type === 'api' ? 'rgba(249,115,22,0.15)' :
          'rgba(255,255,255,0.05)'
        } 0%, transparent 70%)`
      }}
      />

      <div className="relative p-3 flex items-center gap-3">
        <div className={clsx(
          "p-2 rounded-lg border border-white/5 shadow-inner",
          "bg-gradient-to-br from-white/5 to-transparent"
        )}>
          {getIcon(type)}
        </div>
        
        <div className="flex flex-col min-w-0">
          <span className="text-sm font-medium text-gray-200 truncate leading-tight">
            {label}
          </span>
          <div className="flex items-center gap-2 mt-0.5">
            <span className="text-[10px] uppercase tracking-wider text-gray-500 font-semibold">
              {type}
            </span>
            <span className="w-0.5 h-0.5 rounded-full bg-gray-600" />
            <span className="text-[10px] text-gray-500">
              {size} lines
            </span>
          </div>
        </div>
      </div>

      {/* Handles */}
      <Handle type="target" position={Position.Left} className="bg-blue-500 w-1.5 h-3 rounded-sm border-none opacity-0 group-hover:opacity-100 transition-opacity" />
      <Handle type="source" position={Position.Right} className="bg-purple-500 w-1.5 h-3 rounded-sm border-none opacity-0 group-hover:opacity-100 transition-opacity" />
    </div>
  );
};

export default memo(CustomNode);
