import React from 'react';
import { ShieldCheck, Cpu, Activity, Terminal, CheckCircle2, Zap, Radio, Search } from 'lucide-react';

interface MockupProps {
  type: 'lexmind' | 'agentdev' | 'repzo';
}

export const MockupPreview: React.FC<MockupProps> = ({ type }) => {
  if (type === 'lexmind') {
    return (
      <div className="w-full h-full min-h-[380px] md:min-h-[460px] bg-[#0A0D14] rounded-2xl p-6 text-white font-sans flex flex-col justify-between shadow-2xl border border-neutral-800 relative overflow-hidden group">
        {/* Subtle subtle gradient glow */}
        <div className="absolute top-0 right-0 w-72 h-72 bg-blue-600/10 rounded-full blur-3xl pointer-events-none" />

        {/* Top Header */}
        <div className="flex items-center justify-between border-b border-neutral-800 pb-4 relative z-10">
          <div className="flex items-center space-x-3">
            <div className="w-3 h-3 rounded-full bg-blue-500 animate-pulse" />
            <span className="font-mono-code text-xs tracking-wider text-blue-400 font-semibold uppercase">
              LEXMIND // INLEGALBERT RAG ENGINE
            </span>
          </div>
          <div className="flex items-center space-x-2 text-xs text-neutral-400 font-mono-code">
            <ShieldCheck className="w-4 h-4 text-emerald-400" />
            <span>50,000+ Precedents Indexed</span>
          </div>
        </div>

        {/* Main Content Area */}
        <div className="my-6 space-y-4 relative z-10">
          {/* Search & Query simulation */}
          <div className="bg-neutral-900/90 border border-neutral-700/80 rounded-xl p-3.5 flex items-center justify-between">
            <div className="flex items-center space-x-3 text-sm text-neutral-300">
              <Search className="w-4 h-4 text-blue-400" />
              <span className="font-mono-code text-xs text-neutral-200">
                QUERY: "Precedents on breach of contract under Section 73 Indian Contract Act"
              </span>
            </div>
            <span className="bg-blue-500/20 text-blue-300 text-[10px] font-mono-code px-2 py-0.5 rounded border border-blue-500/30">
              Hit@5: 92.4%
            </span>
          </div>

          {/* RAG Results & Summarization Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            <div className="bg-neutral-900/60 border border-neutral-800 rounded-xl p-4 space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-xs text-neutral-400 font-mono-code">SHAP Explainability</span>
                <span className="text-[11px] text-emerald-400 font-medium">Verdict: Allowed (88%)</span>
              </div>
              <div className="h-1.5 w-full bg-neutral-800 rounded-full overflow-hidden">
                <div className="h-full bg-blue-500 rounded-full w-[88%]" />
              </div>
              <p className="text-xs text-neutral-400 leading-relaxed pt-1">
                BART-large summarization extracted key breach clauses and Supreme Court rulings with 8 entity tags.
              </p>
            </div>

            <div className="bg-neutral-900/60 border border-neutral-800 rounded-xl p-4 space-y-2">
              <span className="text-xs text-neutral-400 font-mono-code">Extracted Entity Tags</span>
              <div className="flex flex-wrap gap-1.5 pt-1">
                {['Section 73', 'Damages', 'Supreme Court', 'Petitioner', 'Ratio Decidendi'].map((tag) => (
                  <span key={tag} className="text-[10px] bg-neutral-800 text-blue-300 px-2 py-0.5 rounded border border-neutral-700 font-mono-code">
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Footer Metrics */}
        <div className="flex items-center justify-between pt-3 border-t border-neutral-800 text-xs text-neutral-500 font-mono-code relative z-10">
          <span>Pinecone Vector DB + CrossEncoder</span>
          <span className="text-neutral-400">AWS EC2 Deployed</span>
        </div>
      </div>
    );
  }

  if (type === 'agentdev') {
    return (
      <div className="w-full h-full min-h-[380px] md:min-h-[460px] bg-[#0D0B14] rounded-2xl p-6 text-white font-sans flex flex-col justify-between shadow-2xl border border-neutral-800 relative overflow-hidden group">
        <div className="absolute bottom-0 left-0 w-72 h-72 bg-purple-600/10 rounded-full blur-3xl pointer-events-none" />

        {/* Header */}
        <div className="flex items-center justify-between border-b border-neutral-800 pb-4 relative z-10">
          <div className="flex items-center space-x-3">
            <Cpu className="w-4 h-4 text-purple-400 animate-spin" />
            <span className="font-mono-code text-xs tracking-wider text-purple-400 font-semibold uppercase">
              AGENTDEV // LANGGRAPH ORCHESTRATOR
            </span>
          </div>
          <div className="flex items-center space-x-2 text-xs text-emerald-400 font-mono-code">
            <Radio className="w-3.5 h-3.5 animate-pulse" />
            <span>WebSocket &lt;2s Latency</span>
          </div>
        </div>

        {/* 5-Agent Status Pipeline */}
        <div className="my-6 space-y-4 relative z-10">
          <div className="text-xs text-neutral-400 font-mono-code uppercase tracking-wider">
            Active Multi-Agent Workflow State:
          </div>

          <div className="grid grid-cols-5 gap-2">
            {[
              { name: 'PLANNER', status: 'COMPLETE', color: 'border-emerald-500/50 text-emerald-400 bg-emerald-500/10' },
              { name: 'RETRIEVER', status: 'ACTIVE', color: 'border-purple-500/50 text-purple-300 bg-purple-500/20' },
              { name: 'CODER', status: 'RUNNING', color: 'border-blue-500/50 text-blue-400 bg-blue-500/10' },
              { name: 'REVIEWER', status: 'QUEUED', color: 'border-neutral-700 text-neutral-500 bg-neutral-900' },
              { name: 'GENERATOR', status: 'WAITING', color: 'border-neutral-700 text-neutral-500 bg-neutral-900' },
            ].map((agent) => (
              <div key={agent.name} className={`p-2.5 rounded-lg border text-center font-mono-code ${agent.color}`}>
                <div className="text-[10px] font-bold">{agent.name}</div>
                <div className="text-[8px] mt-1 opacity-80">{agent.status}</div>
              </div>
            ))}
          </div>

          {/* Terminal / Output Simulation */}
          <div className="bg-neutral-950 border border-neutral-800 rounded-xl p-4 font-mono-code text-xs space-y-1.5 text-neutral-300">
            <div className="flex items-center space-x-2 text-neutral-500">
              <Terminal className="w-3.5 h-3.5 text-purple-400" />
              <span>pgVector Context Query executed in 142ms</span>
            </div>
            <div className="text-purple-300">
              &gt; Agent Planner: Decomposing user prompt into 3 refactoring tasks...
            </div>
            <div className="text-emerald-400">
              &gt; Agent Coder: Generated TypeScript API handler + WebSocket subscriber.
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="flex items-center justify-between pt-3 border-t border-neutral-800 text-xs text-neutral-500 font-mono-code relative z-10">
          <span>pgVector + FastAPI WebSockets</span>
          <span className="text-purple-400">Automating 5+ Developer Workflows</span>
        </div>
      </div>
    );
  }

  // REPZO
  return (
    <div className="w-full h-full min-h-[380px] md:min-h-[460px] bg-[#07140E] rounded-2xl p-6 text-white font-sans flex flex-col justify-between shadow-2xl border border-neutral-800 relative overflow-hidden group">
      <div className="absolute top-0 left-0 w-72 h-72 bg-emerald-600/10 rounded-full blur-3xl pointer-events-none" />

      {/* Header */}
      <div className="flex items-center justify-between border-b border-neutral-800 pb-4 relative z-10">
        <div className="flex items-center space-x-3">
          <Activity className="w-4 h-4 text-emerald-400 animate-pulse" />
          <span className="font-mono-code text-xs tracking-wider text-emerald-400 font-semibold uppercase">
            REPZO // REAL-TIME VISION & VOICE COACH
          </span>
        </div>
        <div className="flex items-center space-x-2 text-xs text-emerald-400 font-mono-code bg-emerald-950/80 px-2.5 py-1 rounded-full border border-emerald-800">
          <Zap className="w-3 h-3" />
          <span>30 FPS WebRTC Stream</span>
        </div>
      </div>

      {/* Main Vision Simulation */}
      <div className="my-6 space-y-4 relative z-10">
        <div className="relative bg-neutral-900 border border-emerald-900/50 rounded-xl p-5 overflow-hidden flex flex-col justify-between min-h-[160px]">
          {/* Skeleton Pose Mesh Overlay Simulation */}
          <div className="absolute inset-0 opacity-20 flex items-center justify-center pointer-events-none">
            <svg width="200" height="120" viewBox="0 0 200 120" className="stroke-emerald-400 fill-none stroke-2">
              <circle cx="100" cy="20" r="10" />
              <line x1="100" y1="30" x2="100" y2="70" />
              <line x1="100" y1="40" x2="70" y2="60" />
              <line x1="100" y1="40" x2="130" y2="60" />
              <line x1="100" y1="70" x2="80" y2="110" />
              <line x1="100" y1="70" x2="120" y2="110" />
            </svg>
          </div>

          <div className="flex justify-between items-start">
            <div>
              <span className="text-[10px] font-mono-code uppercase tracking-wider text-neutral-400">Exercise Detected</span>
              <h4 className="text-xl font-bold text-emerald-300 font-editorial">Barbell Squats</h4>
            </div>
            <div className="text-right">
              <span className="text-[10px] font-mono-code uppercase tracking-wider text-neutral-400">Reps Counted</span>
              <div className="text-2xl font-bold text-white font-mono-code">12 / 15</div>
            </div>
          </div>

          <div className="bg-emerald-950/90 border border-emerald-700/60 rounded-lg p-3 flex items-center space-x-3 mt-4">
            <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0" />
            <div className="text-xs text-emerald-200">
              <span className="font-semibold">Groq Audio Feedback (&lt;500ms):</span> "Keep your chest upright on the descent. Perfect depth on rep 12!"
            </div>
          </div>
        </div>
      </div>

      {/* Footer */}
      <div className="flex items-center justify-between pt-3 border-t border-neutral-800 text-xs text-neutral-500 font-mono-code relative z-10">
        <span>MediaPipe + OpenCV + gTTS</span>
        <span className="text-emerald-400">Deployed on Vercel + FastAPI</span>
      </div>
    </div>
  );
};
