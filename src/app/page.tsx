import GraphViewer from "@/components/GraphViewer";
import { Sparkles, GitBranch, Code2 } from "lucide-react";

export default function Home() {
  return (
    <main className="flex h-screen flex-col bg-black text-white overflow-hidden">
      {/* Header */}
      <header className="h-16 border-b border-white/10 bg-black/50 backdrop-blur-md flex items-center justify-between px-6 z-10">
        <div className="flex items-center gap-3">
          <div className="h-8 w-8 rounded-lg bg-linear-to-br from-blue-500 to-purple-600 flex items-center justify-center">
            <GitBranch className="h-5 w-5 text-white" />
          </div>
          <h1 className="text-xl font-bold tracking-tight">
            Legacy<span className="text-blue-500">Lens</span>
          </h1>
          <span className="px-2 py-0.5 rounded-full bg-blue-500/10 text-blue-400 text-xs border border-blue-500/20">
            v0.1.0 Beta
          </span>
        </div>

        <div className="flex items-center gap-4 text-sm text-gray-400">
          <div className="flex items-center gap-2">
            <Code2 className="h-4 w-4" />
            <span>Source: /src</span>
          </div>
          <div className="h-4 w-px bg-white/10" />
          <button className="flex items-center gap-2 text-white hover:text-blue-400 transition-colors">
            <Sparkles className="h-4 w-4" />
            <span>AI Insights</span>
          </button>
        </div>
      </header>

      {/* Main Content */}
      <div className="flex-1 relative">
        <GraphViewer />
        
        {/* Overlay Gradient */}
        <div className="absolute inset-0 pointer-events-none bg-linear-to-t from-black/40 to-transparent z-0" />
      </div>
    </main>
  );
}
