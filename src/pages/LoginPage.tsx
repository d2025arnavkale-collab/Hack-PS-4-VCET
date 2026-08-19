import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { Layers, ShieldCheck, Sparkles, Zap } from 'lucide-react';

interface LoginPageProps {
  onNavigate: (path: string) => void;
}

export const LoginPage: React.FC<LoginPageProps> = ({ onNavigate }) => {
  const { setUser } = useApp();
  const [email, setEmail] = useState('alex.vance@ai-ops.dev');
  const [password, setPassword] = useState('••••••••••••');

  const handleSignIn = (e: React.FormEvent) => {
    e.preventDefault();
    setUser({
      name: 'Alex Vance',
      email,
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80',
    });
    onNavigate('/');
  };

  return (
    <div className="min-h-screen bg-[#070A12] flex items-center justify-center p-4">
      <div className="w-full max-w-md bg-[#0D111C] border border-violet-500/30 rounded-2xl shadow-2xl overflow-hidden p-8 space-y-6 glow-purple">
        {/* Brand */}
        <div className="text-center space-y-3">
          <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-violet-600 to-indigo-800 flex items-center justify-center text-white mx-auto shadow-lg border border-violet-400/30">
            <Layers className="w-6 h-6 text-violet-200" />
          </div>
          <div>
            <h1 className="font-mono font-bold text-2xl text-white tracking-tight">Token-Diet</h1>
            <p className="text-xs text-slate-400 font-mono mt-1">Less Context. Same Intelligence.</p>
          </div>
        </div>

        {/* Tagline Box */}
        <div className="p-4 rounded-xl bg-[#111827] border border-[#1F2937] text-center space-y-1">
          <p className="text-xs font-semibold text-slate-200">Post-Retrieval RAG Context Compression</p>
          <p className="text-[11px] text-slate-400 font-sans">
            Compress retrieved context before it reaches the LLM — reducing tokens, latency, and costs.
          </p>
        </div>

        {/* Login Form */}
        <form onSubmit={handleSignIn} className="space-y-4 font-mono text-xs">
          <div className="space-y-1">
            <label className="text-slate-400 text-[11px]">Work Email</label>
            <input
              type="email"
              value={email}
              onChange={e => setEmail(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl bg-[#070A12] border border-[#1F2937] text-white focus:outline-none focus:border-violet-500"
              required
            />
          </div>

          <div className="space-y-1">
            <label className="text-slate-400 text-[11px]">Password</label>
            <input
              type="password"
              value={password}
              onChange={e => setPassword(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl bg-[#070A12] border border-[#1F2937] text-white focus:outline-none focus:border-violet-500"
              required
            />
          </div>

          <button
            type="submit"
            className="w-full py-3 rounded-xl bg-gradient-to-r from-violet-600 to-indigo-600 hover:from-violet-500 hover:to-indigo-500 text-white font-bold text-xs shadow-lg shadow-violet-950/50 transition-all active:scale-98"
          >
            Sign In to Dashboard
          </button>

          <button
            type="button"
            onClick={handleSignIn}
            className="w-full py-3 rounded-xl bg-[#111827] border border-[#1F2937] hover:bg-slate-800 text-slate-200 font-medium flex items-center justify-center gap-2 transition-colors"
          >
            <Sparkles className="w-4 h-4 text-cyan-400 fill-cyan-400" />
            <span>Continue with Google</span>
          </button>
        </form>
      </div>
    </div>
  );
};
