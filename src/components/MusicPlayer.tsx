import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Play, Pause, SkipBack, SkipForward, Volume2, Music, ListMusic } from 'lucide-react';

export interface Track {
  id: string;
  title: string;
  artist: string;
  cover: string;
  color: string;
}

const DUMMY_TRACKS: Track[] = [
  {
    id: '1',
    title: 'Neon Drift',
    artist: 'AI Synth Orchestra',
    cover: 'https://picsum.photos/seed/neon-drift/400/400',
    color: '#ff00ff'
  },
  {
    id: '2',
    title: 'Cyber Pulse',
    artist: 'Machine Heartbeat',
    cover: 'https://picsum.photos/seed/cyber-pulse/400/400',
    color: '#00ffff'
  },
  {
    id: '3',
    title: 'Midnight Grid',
    artist: 'Electric Soul',
    cover: 'https://picsum.photos/seed/midnight-grid/400/400',
    color: '#39ff14'
  }
];

interface MusicPlayerProps {
  onPlayStateChange: (isPlaying: boolean) => void;
}

export const MusicPlayer: React.FC<MusicPlayerProps> = ({ onPlayStateChange }) => {
  const [currentTrackIndex, setCurrentTrackIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const progressInterval = useRef<number | null>(null);

  const currentTrack = DUMMY_TRACKS[currentTrackIndex];

  const togglePlay = () => {
    const newState = !isPlaying;
    setIsPlaying(newState);
    onPlayStateChange(newState);
  };

  const nextTrack = () => {
    setCurrentTrackIndex((prev) => (prev + 1) % DUMMY_TRACKS.length);
    setProgress(0);
  };

  const prevTrack = () => {
    setCurrentTrackIndex((prev) => (prev - 1 + DUMMY_TRACKS.length) % DUMMY_TRACKS.length);
    setProgress(0);
  };

  useEffect(() => {
    if (isPlaying) {
      progressInterval.current = window.setInterval(() => {
        setProgress((prev) => {
          if (prev >= 100) {
            nextTrack();
            return 0;
          }
          return prev + 0.5;
        });
      }, 100);
    } else {
      if (progressInterval.current) clearInterval(progressInterval.current);
    }
    return () => {
      if (progressInterval.current) clearInterval(progressInterval.current);
    };
  }, [isPlaying, currentTrackIndex]);

  return (
    <div className="w-full max-w-md bg-deep-space/40 backdrop-blur-xl neon-border-magenta p-6 relative overflow-hidden group">
      {/* Decorative background glow */}
      <div 
        className="absolute -top-24 -right-24 w-48 h-48 rounded-full blur-[100px] transition-all duration-1000 opacity-20"
        style={{ backgroundColor: currentTrack.color }}
      />
      
      <div className="relative z-10 flex flex-col gap-6">
        <div className="flex gap-6 items-center">
          <div className="relative w-32 h-32 flex-shrink-0">
            <AnimatePresence mode="wait">
              <motion.img
                key={currentTrack.id}
                initial={{ opacity: 0, scale: 0.8, rotate: -10 }}
                animate={{ opacity: 1, scale: 1, rotate: 0 }}
                exit={{ opacity: 0, scale: 1.1, rotate: 10 }}
                src={currentTrack.cover}
                alt={currentTrack.title}
                className="w-full h-full object-cover neon-border-cyan rounded-lg"
                referrerPolicy="no-referrer"
              />
            </AnimatePresence>
            
            {/* Visualizer overlay */}
            {isPlaying && (
              <div className="absolute inset-0 flex items-end justify-center gap-1 pb-2 bg-black/30 rounded-lg overflow-hidden">
                {[...Array(6)].map((_, i) => (
                  <motion.div
                    key={i}
                    animate={{
                      height: [4, 20, 8, 24, 12][(i + Math.floor(progress / 5)) % 5]
                    }}
                    transition={{
                      duration: 0.4,
                      repeat: Infinity,
                      ease: "easeInOut",
                      delay: i * 0.1
                    }}
                    className="w-1 bg-neon-cyan neon-glow-cyan"
                  />
                ))}
              </div>
            )}
          </div>

          <div className="flex-1 min-w-0">
            <motion.h3 
              key={`${currentTrack.id}-title`}
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              className="text-xl font-display neon-glow-magenta truncate"
            >
              {currentTrack.title}
            </motion.h3>
            <motion.p 
              key={`${currentTrack.id}-artist`}
              initial={{ y: 10, opacity: 0 }}
              animate={{ y: 0, opacity: 0.6 }}
              className="text-sm uppercase tracking-widest text-white/60 truncate"
            >
              {currentTrack.artist}
            </motion.p>
            
            <div className="mt-4 flex items-center gap-4 text-white/40">
              <Music className="w-4 h-4" />
              <div className="text-[10px] uppercase font-bold tracking-tighter">AI Mastering: Active</div>
            </div>
          </div>
        </div>

        {/* Progress Bar */}
        <div className="space-y-2">
          <div className="h-1 w-full bg-white/10 rounded-full overflow-hidden">
            <motion.div 
              className="h-full bg-neon-magenta neon-glow-magenta"
              animate={{ width: `${progress}%` }}
              transition={{ duration: 0.1, ease: "linear" }}
            />
          </div>
          <div className="flex justify-between text-[10px] font-mono text-white/40 uppercase">
            <span>{Math.floor((progress / 100) * 3)}:{Math.floor(((progress / 100) * 3 * 60) % 60).toString().padStart(2, '0')}</span>
            <span>03:00</span>
          </div>
        </div>

        {/* Controls */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <button className="p-2 text-white/60 hover:text-white transition-colors" id="playlist-btn">
              <ListMusic className="w-5 h-5" />
            </button>
            <div className="flex items-center gap-2 px-3 py-1 bg-white/5 rounded-full border border-white/10">
              <Volume2 className="w-4 h-4 text-white/40" />
              <div className="w-16 h-1 bg-white/10 rounded-full overflow-hidden relative">
                <div className="absolute inset-0 bg-neon-cyan w-3/4 opacity-50" />
              </div>
            </div>
          </div>

          <div className="flex items-center gap-6">
            <button 
              onClick={prevTrack}
              className="group p-2 text-white/60 hover:text-neon-cyan transition-all"
              id="prev-btn"
            >
              <SkipBack className="w-6 h-6 fill-current opacity-50 group-hover:opacity-100" />
            </button>
            <button 
              onClick={togglePlay}
              className="w-14 h-14 rounded-full flex items-center justify-center bg-transparent border-2 border-neon-magenta neon-border-magenta group hover:scale-110 transition-transform active:scale-95"
              id="play-btn"
            >
              {isPlaying ? (
                <Pause className="w-6 h-6 text-neon-magenta fill-current" />
              ) : (
                <Play className="w-6 h-6 text-neon-magenta fill-current ml-1" />
              )}
            </button>
            <button 
              onClick={nextTrack}
              className="group p-2 text-white/60 hover:text-neon-cyan transition-all"
              id="next-btn"
            >
              <SkipForward className="w-6 h-6 fill-current opacity-50 group-hover:opacity-100" />
            </button>
          </div>

          <div className="w-12" /> {/* Spacer */}
        </div>
      </div>
    </div>
  );
};
