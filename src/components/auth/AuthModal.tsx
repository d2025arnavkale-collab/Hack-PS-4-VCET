import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { Layers, ShieldCheck, Sparkles, X } from 'lucide-react';

export const AuthModal: React.FC = () => {
  const { isAuthModalOpen, setIsAuthModalOpen, setUser, user } = useApp();
  const [email, setEmail] = useState('alex.vance@ai-ops.dev');
  const [password, setPassword] = useState('••••••••••••');

  if (!isAuthModalOpen) return null;

  const handleSignIn = (e: React.FormEvent) => {
    e.preventDefault();
    setUser({
      name: 'Alex Vance',
      email,
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80',
    });
    setIsAuthModalOpen(false);
  };

  const handleSignOut = () => {
    setUser(null);
    setIsAuthModalOpen(false);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-fade-in">
      <div className="w-full max-w-md bg-[#0D111C] border border-violet-500/30 rounded-2xl shadow-2xl overflow-hidden glow-purple">
        {/* Header */}
        <div className="p-6 border-b border-[#1F2937] flex items-center justify-between bg-[#111827]">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-violet-600 to-indigo-800 flex items-center justify-center text-white font-bold shadow-md border border-violet-400/30">
              <Layers className="w-5 h-5 text-violet-200" />
            </div>
            <div>
              <h3 className="font-mono font-bold text-white text-base">Token-Diet</h3>
              <p className="text-[11px] text-slate-400 font-mono">Developer Portal</p>
            </div>
          </div>

          <button
            onClick={() => setIsAuthModalOpen(false)}
            className="p-1.5 rounded-lg bg-[#070A12] border border-[#1F2937] text-slate-400 hover:text-white"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 space-y-5">
          {user ? (
            <div className="space-y-4 text-center py-2">
              <img
                src={user.avatar}
                alt={user.name}
                className="w-16 h-16 rounded-full mx-auto border-2 border-violet-500 shadow-md"
              />
              <div>
                <h4 className="font-bold text-white text-base">{user.name}</h4>
                <p className="text-xs text-slate-400 font-mono">{user.email}</p>
              </div>

              <div className="p-3 rounded-xl bg-[#111827] border border-[#1F2937] text-xs font-mono text-emerald-400 flex items-center justify-center gap-2">
                <ShieldCheck className="w-4 h-4 text-emerald-400" />
                <span>Enterprise API Plan Active</span>
              </div>

              <button
                onClick={handleSignOut}
                className="w-full py-2.5 rounded-xl bg-rose-950/60 text-rose-300 border border-rose-500/40 hover:bg-rose-900/80 font-mono text-xs font-semibold transition-colors"
              >
                Sign Out
              </button>
            </div>
          ) : (
            <form onSubmit={handleSignIn} className="space-y-4 text-xs font-mono">
              <div className="text-center space-y-1 pb-1">
                <h4 className="text-sm font-bold text-white">Compress context. Accelerate inference.</h4>
                <p className="text-[11px] text-slate-400 font-sans">
                  Sign in to manage API keys, observability logs, and context routing.
                </p>
              </div>

              <div className="space-y-1 text-left">
                <label className="text-slate-400 text-[11px]">Work Email</label>
                <input
                  type="email"
                  value={email}
                  onChange={e => setEmail(e.target.value)}
                  className="w-full px-3 py-2 rounded-lg bg-[#070A12] border border-[#1F2937] text-white focus:outline-none focus:border-violet-500"
                  required
                />
              </div>

              <div className="space-y-1 text-left">
                <label className="text-slate-400 text-[11px]">Password</label>
                <input
                  type="password"
                  value={password}
                  onChange={e => setPassword(e.target.value)}
                  className="w-full px-3 py-2 rounded-lg bg-[#070A12] border border-[#1F2937] text-white focus:outline-none focus:border-violet-500"
                  required
                />
              </div>

              <button
                type="submit"
                className="w-full py-2.5 rounded-xl bg-gradient-to-r from-violet-600 to-indigo-600 hover:from-violet-500 hover:to-indigo-500 text-white font-bold text-xs shadow-lg transition-all"
              >
                Continue with Email
              </button>

              <div className="relative my-3 text-center">
                <div className="absolute inset-0 flex items-center">
                  <div className="w-full border-t border-[#1F2937]"></div>
                </div>
                <span className="relative bg-[#0D111C] px-2 text-[10px] text-slate-500 uppercase">Or</span>
              </div>

              <button
                type="button"
                onClick={handleSignIn}
                className="w-full py-2.5 rounded-xl bg-[#111827] border border-[#1F2937] hover:bg-slate-800 text-slate-200 font-medium flex items-center justify-center gap-2 transition-colors"
              >
                <Sparkles className="w-4 h-4 text-cyan-400 fill-cyan-400" />
                <span>Continue with Google / GitHub</span>
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};
