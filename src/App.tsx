/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { motion } from 'motion/react';
import { SnakeGame } from './components/SnakeGame';
import { MusicPlayer } from './components/MusicPlayer';
import { Terminal, Gamepad2, Disc3 } from 'lucide-react';

export default function App() {
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentScore, setCurrentScore] = useState(0);

  return (
    <div className="min-h-screen bg-deep-space selection:bg-neon-magenta/30 flex flex-col relative overflow-hidden">
      {/* Background Ambience */}
      <div className="fixed inset-0 pointer-events-none">
        <div className="absolute top-0 left-1/4 w-[500px] h-[500px] bg-neon-magenta/5 rounded-full blur-[120px]" />
        <div className="absolute bottom-0 right-1/4 w-[500px] h-[500px] bg-neon-cyan/5 rounded-full blur-[120px]" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full bg-[radial-gradient(circle_at_center,rgba(255,255,255,0.02)_0,transparent_100%)] opacity-50" />
      </div>

      {/* Header */}
      <header className="relative z-20 border-b border-white/5 bg-black/40 backdrop-blur-md px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 flex items-center justify-center rounded-lg bg-neon-magenta/10 border border-neon-magenta/20 p-2">
            <Gamepad2 className="w-full h-full text-neon-magenta" />
          </div>
          <div>
            <h1 className="text-xl font-display neon-glow-cyan tracking-tight">NEON SYNTH SNAKE</h1>
            <div className="flex items-center gap-2 text-[10px] uppercase font-bold tracking-widest text-white/30">
              <span className="w-1.5 h-1.5 rounded-full bg-neon-green animate-pulse" />
              System Status: Optimal
            </div>
          </div>
        </div>

        <div className="hidden md:flex items-center gap-6">
          <div className="flex flex-col items-end">
            <span className="text-[10px] uppercase font-bold tracking-widest text-white/30">Session XP</span>
            <span className="text-lg font-display text-white/80">{currentScore * 5}</span>
          </div>
          <div className="w-px h-8 bg-white/10" />
          <div className="flex items-center gap-4">
            <Disc3 className={`w-5 h-5 text-neon-cyan ${isPlaying ? 'animate-spin-slow' : 'opacity-30'}`} />
            <span className={`text-xs uppercase tracking-widest ${isPlaying ? 'text-neon-cyan' : 'text-white/20'}`}>
              {isPlaying ? 'Audio Stream: Live' : 'Audio Stream: Off'}
            </span>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 relative z-10 flex flex-col items-center justify-center p-4 lg:p-8 gap-8">
        <div className="w-full max-w-7xl grid grid-cols-1 lg:grid-cols-[1fr_400px] gap-8 items-center">
          
          {/* Game Window */}
          <section className="flex justify-center" id="game-section">
            <motion.div 
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.5, ease: "easeOut" }}
              className="relative p-2 lg:p-4 bg-white/[0.02] border border-white/10 rounded-2xl backdrop-blur-sm shadow-2xl"
            >
              {/* Corner Accents */}
              <div className="absolute -top-1 -left-1 w-6 h-6 border-t-2 border-l-2 border-neon-cyan" />
              <div className="absolute -top-1 -right-1 w-6 h-6 border-t-2 border-r-2 border-neon-magenta" />
              <div className="absolute -bottom-1 -left-1 w-6 h-6 border-b-2 border-l-2 border-neon-magenta" />
              <div className="absolute -bottom-1 -right-1 w-6 h-6 border-b-2 border-r-2 border-neon-cyan" />

              <SnakeGame onScoreChange={setCurrentScore} isPaused={!isPlaying} />
            </motion.div>
          </section>

          {/* Player & Sidebar */}
          <aside className="flex flex-col gap-6" id="sidebar-section">
            <motion.div
              initial={{ x: 50, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ delay: 0.2 }}
            >
              <MusicPlayer onPlayStateChange={setIsPlaying} />
            </motion.div>

            {/* Instruction Card */}
            <motion.div
              initial={{ x: 50, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ delay: 0.4 }}
              className="bg-black/40 backdrop-blur-md p-5 border border-white/5 rounded-xl font-mono text-[11px] leading-relaxed relative overflow-hidden group"
            >
              <div className="absolute top-0 right-0 p-3 opacity-20 group-hover:opacity-100 transition-opacity">
                <Terminal className="w-4 h-4 text-neon-cyan" />
              </div>
              <h4 className="text-neon-cyan uppercase mb-3 flex items-center gap-2">
                <span className="w-1 h-3 bg-neon-cyan block" />
                Transmission: Instructions
              </h4>
              <ul className="space-y-2 text-white/50">
                <li className="flex gap-2">
                  <span className="text-neon-magenta">01.</span>
                  <span>Connect audio link to activate sequence momentum.</span>
                </li>
                <li className="flex gap-2">
                  <span className="text-neon-magenta">02.</span>
                  <span>Use [ARROW_KEYS] to redefine terminal vector path.</span>
                </li>
                <li className="flex gap-2">
                  <span className="text-neon-magenta">03.</span>
                  <span>Absorb data nodes to expand system complexity.</span>
                </li>
                <li className="flex gap-2">
                  <span className="text-neon-magenta">04.</span>
                  <span>Avoid peripheral boundary collision at all costs.</span>
                </li>
              </ul>
            </motion.div>
          </aside>
        </div>
      </main>

      {/* Footer Stat Bar */}
      <footer className="relative z-20 bg-black/60 border-t border-white/5 px-6 py-2 flex justify-between items-center text-[10px] font-mono lowercase text-white/20">
        <div className="flex gap-4">
          <span>LATENCY: 12ms</span>
          <span>GPU_LOAD: 2.4%</span>
          <span>S_CORE_V: 1.2v</span>
        </div>
        <div className="flex gap-4">
          <span>AI_STUDIO_APP v1.0.4</span>
          <span className="text-neon-cyan/40">ENCRYPTION: AES-256</span>
        </div>
      </footer>

      <style dangerouslySetInnerHTML={{ __html: `
        @keyframes spin-slow {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        .animate-spin-slow {
          animation: spin-slow 8s linear infinite;
        }
      `}} />
    </div>
  );
}
