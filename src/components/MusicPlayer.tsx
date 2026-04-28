import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Play, Pause, SkipForward, SkipBack, Music, Volume2, History } from 'lucide-react';

const PLAYLIST = [
  {
    title: "Synthwave Dreams",
    artist: "Neon Walker",
    url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3",
    color: "#39FF14"
  },
  {
    title: "Cyber Runner",
    artist: "Glitch Mob",
    url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3",
    color: "#FF007F"
  },
  {
    title: "Midnight Drive",
    artist: "Retro Soul",
    url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3",
    color: "#00F3FF"
  }
];

export default function MusicPlayer() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const [volume, setVolume] = useState(0.5);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  
  const currentTrack = PLAYLIST[currentIndex];

  useEffect(() => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.play().catch(() => setIsPlaying(false));
      } else {
        audioRef.current.pause();
      }
    }
  }, [isPlaying, currentIndex]);

  const togglePlay = () => setIsPlaying(!isPlaying);

  const handleNext = () => {
    setCurrentIndex((prev) => (prev + 1) % PLAYLIST.length);
    setProgress(0);
  };

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev - 1 + PLAYLIST.length) % PLAYLIST.length);
    setProgress(0);
  };

  const onTimeUpdate = () => {
    if (audioRef.current) {
      const p = (audioRef.current.currentTime / audioRef.current.duration) * 100;
      setProgress(p || 0);
      if (p >= 100) handleNext();
    }
  };

  const handleProgressChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const p = parseFloat(e.target.value);
    if (audioRef.current) {
      audioRef.current.currentTime = (p / 100) * audioRef.current.duration;
      setProgress(p);
    }
  };

  return (
    <div className="glass-morphism rounded-3xl p-6 w-full max-w-[360px] relative overflow-hidden group">
      {/* Dynamic Background Glow */}
      <div 
        className="absolute -top-24 -right-24 w-48 h-48 rounded-full blur-[80px] opacity-20 transition-colors duration-1000"
        style={{ backgroundColor: currentTrack.color }}
      />
      
      <div className="relative z-10 flex flex-col gap-6">
        <header className="flex justify-between items-center">
          <div className="flex items-center gap-2 text-slate-500 font-mono text-[10px] uppercase tracking-widest">
            <Music size={12} className="text-neon-pink" />
            <span>Now Playing</span>
          </div>
          <History size={16} className="text-slate-600 cursor-pointer hover:text-white transition-colors" />
        </header>

        {/* Album Art / Visualization */}
        <div className="relative aspect-square rounded-2xl bg-slate-900 border border-white/5 overflow-hidden flex items-center justify-center">
          <motion.div 
            animate={{ 
              rotate: isPlaying ? 360 : 0,
              scale: isPlaying ? [1, 1.05, 1] : 1
            }}
            transition={{ 
              rotate: { repeat: Infinity, duration: 10, ease: "linear" },
              scale: { repeat: Infinity, duration: 2, ease: "easeInOut" }
            }}
            className="w-40 h-40 rounded-full border-2 border-dashed border-white/20 flex items-center justify-center p-4 relative"
            style={{ 
              borderColor: currentTrack.color + '44',
              boxShadow: isPlaying ? `0 0 30px ${currentTrack.color}33` : 'none'
            }}
          >
            <div 
              className="w-full h-full rounded-full bg-slate-950 flex items-center justify-center border border-white/10"
              style={{ boxShadow: `inset 0 0 20px ${currentTrack.color}22` }}
            >
              <Music size={40} style={{ color: currentTrack.color }} className="opacity-50" />
            </div>
          </motion.div>
          
          {/* Audio Visualization Bars (Animated if playing) */}
          <div className="absolute bottom-4 left-0 right-0 px-8 flex items-end justify-center gap-1 h-8">
            {Array.from({ length: 12 }).map((_, i) => (
              <motion.div
                key={i}
                animate={{ 
                  height: isPlaying ? [4, Math.random() * 24 + 4, 4] : 4
                }}
                transition={{ 
                  repeat: Infinity, 
                  duration: 0.5 + Math.random() * 0.5,
                  ease: "easeInOut"
                }}
                className="w-1 rounded-full"
                style={{ backgroundColor: currentTrack.color }}
              />
            ))}
          </div>
        </div>

        {/* Info */}
        <div className="text-center space-y-1">
          <AnimatePresence mode="wait">
            <motion.h3 
              key={currentTrack.title}
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: -20, opacity: 0 }}
              className="text-xl font-bold tracking-tight text-white"
            >
              {currentTrack.title}
            </motion.h3>
          </AnimatePresence>
          <p className="text-slate-400 text-sm font-medium">{currentTrack.artist}</p>
        </div>

        {/* Scrub Bar */}
        <div className="space-y-2">
          <input 
            type="range"
            min="0"
            max="100"
            value={progress}
            onChange={handleProgressChange}
            className="w-full h-1 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-neon-pink"
            style={{ 
              backgroundImage: `linear-gradient(to right, ${currentTrack.color} ${progress}%, transparent ${progress}%)`
            }}
          />
          <div className="flex justify-between text-[10px] font-mono text-slate-500 uppercase tracking-tighter">
            <span>0:00</span>
            <span>-2:45</span>
          </div>
        </div>

        {/* Controls */}
        <div className="flex items-center justify-between gap-4 px-2">
          <button 
            onClick={handlePrev}
            className="p-3 rounded-full hover:bg-white/5 transition-colors text-slate-400 hover:text-white"
          >
            <SkipBack fill="currentColor" size={24} />
          </button>

          <button 
            onClick={togglePlay}
            className="w-14 h-14 rounded-full flex items-center justify-center transition-all shadow-lg active:scale-95"
            style={{ 
              backgroundColor: currentTrack.color,
              boxShadow: `0 0 20px ${currentTrack.color}66`
            }}
          >
            {isPlaying ? (
              <Pause size={28} className="text-slate-950" fill="currentColor" />
            ) : (
              <Play size={28} className="text-slate-950 ml-1" fill="currentColor" />
            )}
          </button>

          <button 
            onClick={handleNext}
            className="p-3 rounded-full hover:bg-white/5 transition-colors text-slate-400 hover:text-white"
          >
            <SkipForward fill="currentColor" size={24} />
          </button>
        </div>

        {/* Volume */}
        <div className="flex items-center gap-3 px-4 pt-2 group/vol">
          <Volume2 size={14} className="text-slate-500 group-hover/vol:text-white transition-colors" />
          <input 
            type="range"
            min="0"
            max="1"
            step="0.01"
            value={volume}
            onChange={(e) => {
              const v = parseFloat(e.target.value);
              setVolume(v);
              if (audioRef.current) audioRef.current.volume = v;
            }}
            className="flex-1 h-0.5 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-white/40"
          />
        </div>
      </div>

      <audio 
        ref={audioRef}
        src={currentTrack.url}
        onTimeUpdate={onTimeUpdate}
      />
    </div>
  );
}
