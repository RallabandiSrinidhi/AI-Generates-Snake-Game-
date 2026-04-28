/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import SnakeGame from './components/SnakeGame';
import MusicPlayer from './components/MusicPlayer';
import { motion } from 'motion/react';

export default function App() {
  return (
    <div className="min-h-screen w-full relative flex items-center justify-center overflow-hidden">
      {/* Dynamic Background Gradients */}
      <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] rounded-full bg-neon-pink opacity-[0.07] blur-[120px] animate-pulse" />
      <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] rounded-full bg-neon-green opacity-[0.07] blur-[120px] animate-pulse" />
      
      {/* Decorative Grid Lines */}
      <div 
        className="absolute inset-0 opacity-[0.03] pointer-events-none"
        style={{
          backgroundImage: `
            linear-gradient(to right, white 1px, transparent 1px),
            linear-gradient(to bottom, white 1px, transparent 1px)
          `,
          backgroundSize: '40px 40px'
        }}
      />

      <main className="relative z-10 w-full max-w-7xl mx-auto px-4 py-8 lg:py-0 flex flex-col lg:flex-row items-center justify-center gap-12 lg:gap-24 h-full">
        
        {/* Left Side: Game Section */}
        <motion.section 
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="flex-1 flex flex-col items-center gap-4"
        >
          <div className="text-center space-y-2 mb-4">
            <h1 className="text-5xl lg:text-7xl font-black italic tracking-tighter text-white">
              NEON<span className="text-neon-pink neon-text-pink">RHYTHM</span>
            </h1>
            <p className="text-slate-500 font-mono text-xs uppercase tracking-[0.4em]">Retro Fusion Gaming Engine</p>
          </div>
          
          <SnakeGame />
        </motion.section>

        {/* Right Side: Music Section */}
        <motion.section
          initial={{ opacity: 0, x: 30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
          className="lg:w-[400px]"
        >
          <MusicPlayer />
          
          <div className="mt-8 p-4 glass-morphism rounded-2xl hidden lg:block">
            <h4 className="text-[10px] font-mono uppercase tracking-widest text-slate-500 mb-2">System Status</h4>
            <div className="space-y-2">
              <div className="flex justify-between items-center text-[10px] font-mono">
                <span className="text-slate-400">Audio Stream</span>
                <span className="text-neon-green">ACTIVE</span>
              </div>
              <div className="flex justify-between items-center text-[10px] font-mono">
                <span className="text-slate-400">Physics Engine</span>
                <span className="text-neon-green">STABLE</span>
              </div>
              <div className="w-full bg-slate-800 h-1 rounded-full overflow-hidden">
                <motion.div 
                  animate={{ x: ['-100%', '100%'] }}
                  transition={{ repeat: Infinity, duration: 2, ease: "linear" }}
                  className="w-1/2 h-full bg-neon-pink"
                />
              </div>
            </div>
          </div>
        </motion.section>
      </main>

      {/* Footer / Meta Data */}
      <footer className="absolute bottom-6 left-1/2 -translate-x-1/2 w-full px-12 flex justify-between items-center z-50 pointer-events-none">
        <div className="hidden md:block">
          <p className="text-[9px] font-mono text-slate-600 uppercase tracking-widest">
            Protocol: 0x9928-VX-01
          </p>
        </div>
        <div>
          <p className="text-[9px] font-mono text-slate-600 uppercase tracking-widest text-center">
            Designed for <span className="text-slate-400">Cyber City One</span>
          </p>
        </div>
        <div className="hidden md:block">
          <p className="text-[9px] font-mono text-slate-600 uppercase tracking-widest text-right">
            Time: {new Date().toLocaleTimeString()}
          </p>
        </div>
      </footer>
    </div>
  );
}
