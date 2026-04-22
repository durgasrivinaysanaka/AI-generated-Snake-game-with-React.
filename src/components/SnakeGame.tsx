import React, { useState, useEffect, useCallback, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Trophy, RefreshCw, Play } from 'lucide-react';

interface Point {
  x: number;
  y: number;
}

interface SnakeGameProps {
  onScoreChange: (score: number) => void;
  isPaused: boolean;
}

const GRID_SIZE = 20;
const INITIAL_SPEED = 150;
const SPEED_INCREMENT = 2;

export const SnakeGame: React.FC<SnakeGameProps> = ({ onScoreChange, isPaused }) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [snake, setSnake] = useState<Point[]>([{ x: 10, y: 10 }]);
  const [food, setFood] = useState<Point>({ x: 5, y: 5 });
  const [direction, setDirection] = useState<Point>({ x: 0, y: -1 });
  const [isGameOver, setIsGameOver] = useState(false);
  const [score, setScore] = useState(0);
  const [highScore, setHighScore] = useState(0);
  const [isGameStarted, setIsGameStarted] = useState(false);
  const scrollLockRef = useRef<boolean>(false);

  const generateFood = useCallback((currentSnake: Point[]) => {
    let newFood: Point;
    while (true) {
      newFood = {
        x: Math.floor(Math.random() * GRID_SIZE),
        y: Math.floor(Math.random() * GRID_SIZE)
      };
      if (!currentSnake.some(segment => segment.x === newFood.x && segment.y === newFood.y)) {
        break;
      }
    }
    return newFood;
  }, []);

  const resetGame = () => {
    setSnake([{ x: 10, y: 10 }]);
    setFood({ x: 5, y: 5 });
    setDirection({ x: 0, y: -1 });
    setIsGameOver(false);
    setScore(0);
    onScoreChange(0);
    setIsGameStarted(true);
  };

  const moveSnake = useCallback(() => {
    if (isGameOver || isPaused || !isGameStarted) return;

    setSnake(prevSnake => {
      const head = prevSnake[0];
      const newHead = {
        x: head.x + direction.x,
        y: head.y + direction.y
      };

      // Wall collision
      if (newHead.x < 0 || newHead.x >= GRID_SIZE || newHead.y < 0 || newHead.y >= GRID_SIZE) {
        setIsGameOver(true);
        return prevSnake;
      }

      // Self collision
      if (prevSnake.some(segment => segment.x === newHead.x && segment.y === newHead.y)) {
        setIsGameOver(true);
        return prevSnake;
      }

      const newSnake = [newHead, ...prevSnake];

      // Food collision
      if (newHead.x === food.x && newHead.y === food.y) {
        setScore(s => {
          const newScore = s + 10;
          onScoreChange(newScore);
          return newScore;
        });
        setFood(generateFood(newSnake));
      } else {
        newSnake.pop();
      }

      return newSnake;
    });
  }, [direction, food, isGameOver, isPaused, isGameStarted, onScoreChange, generateFood]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (!isGameStarted && e.key === ' ') {
        resetGame();
        return;
      }

      switch (e.key) {
        case 'ArrowUp':
          if (direction.y === 0) setDirection({ x: 0, y: -1 });
          break;
        case 'ArrowDown':
          if (direction.y === 0) setDirection({ x: 0, y: 1 });
          break;
        case 'ArrowLeft':
          if (direction.x === 0) setDirection({ x: -1, y: 0 });
          break;
        case 'ArrowRight':
          if (direction.x === 0) setDirection({ x: 1, y: 0 });
          break;
      }
      
      // Prevent scrolling
      if (['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', ' '].includes(e.key)) {
        e.preventDefault();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [direction, isGameStarted]);

  useEffect(() => {
    const speed = Math.max(50, INITIAL_SPEED - (score / 10) * SPEED_INCREMENT);
    const interval = setInterval(moveSnake, speed);
    return () => clearInterval(interval);
  }, [moveSnake, score]);

  useEffect(() => {
    if (score > highScore) {
      setHighScore(score);
    }
  }, [score, highScore]);

  // Drawing
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const size = canvas.width / GRID_SIZE;

    // Clear
    ctx.fillStyle = '#050505';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Draw Grid (Subtle)
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.05)';
    ctx.lineWidth = 1;
    for (let i = 0; i <= GRID_SIZE; i++) {
      ctx.beginPath();
      ctx.moveTo(i * size, 0);
      ctx.lineTo(i * size, canvas.height);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(0, i * size);
      ctx.lineTo(canvas.width, i * size);
      ctx.stroke();
    }

    // Draw Snake
    snake.forEach((segment, i) => {
      ctx.fillStyle = i === 0 ? '#ff00ff' : '#00ffff';
      ctx.shadowBlur = i === 0 ? 15 : 5;
      ctx.shadowColor = i === 0 ? '#ff00ff' : '#00ffff';
      
      const padding = 2;
      ctx.fillRect(
        segment.x * size + padding,
        segment.y * size + padding,
        size - padding * 2,
        size - padding * 2
      );
      ctx.shadowBlur = 0;
    });

    // Draw Food
    ctx.fillStyle = '#39ff14';
    ctx.shadowBlur = 20;
    ctx.shadowColor = '#39ff14';
    ctx.beginPath();
    ctx.arc(
      food.x * size + size / 2,
      food.y * size + size / 2,
      size / 3,
      0,
      Math.PI * 2
    );
    ctx.fill();
    ctx.shadowBlur = 0;

  }, [snake, food]);

  return (
    <div className="relative flex flex-col items-center">
      <div className="flex justify-between w-full mb-4 px-4 font-display">
        <div className="text-neon-cyan">
          <p className="text-xs opacity-60 uppercase tracking-widest">Score</p>
          <p className="text-2xl neon-glow-cyan">{score}</p>
        </div>
        <div className="text-neon-magenta text-right">
          <p className="text-xs opacity-60 uppercase tracking-widest">High Score</p>
          <p className="text-2xl neon-glow-magenta">{highScore}</p>
        </div>
      </div>

      <div className="relative p-1 neon-border-cyan bg-deep-space/50 backdrop-blur-sm">
        <canvas
          ref={canvasRef}
          width={400}
          height={400}
          className="max-w-full aspect-square"
          id="snake-canvas"
        />

        <AnimatePresence>
          {(!isGameStarted || isGameOver) && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 z-10 flex flex-col items-center justify-center bg-black/80 backdrop-blur-md"
              id="game-overlay"
            >
              <h2 className={`text-4xl font-display mb-6 ${isGameOver ? 'text-red-500' : 'text-neon-magenta neon-glow-magenta'}`}>
                {isGameOver ? 'GAME OVER' : 'READY?'}
              </h2>
              
              {isGameOver && (
                <div className="flex items-center gap-2 mb-8 text-neon-cyan">
                  <Trophy className="w-6 h-6" />
                  <span className="text-xl font-display">Final: {score}</span>
                </div>
              )}

              <button
                onClick={resetGame}
                className="group relative px-8 py-3 bg-transparent font-display text-lg tracking-widest overflow-hidden transition-all duration-300"
                id="start-btn"
              >
                <div className="absolute inset-0 border border-neon-cyan opacity-50 group-hover:opacity-100 transition-opacity" />
                <div className="absolute inset-0 bg-neon-cyan/10 translate-y-full group-hover:translate-y-0 transition-transform duration-300" />
                <span className="relative flex items-center gap-2 text-neon-cyan">
                  {isGameOver ? <RefreshCw className="w-5 h-5" /> : <Play className="w-5 h-5 fill-current" />}
                  {isGameOver ? 'RETRY' : 'START GAME'}
                </span>
              </button>

              <p className="mt-6 text-white/40 text-xs uppercase tracking-tighter">
                Press [Space] to {isGameOver ? 'restart' : 'begin'}
              </p>
              <p className="mt-2 text-white/40 text-[10px] uppercase tracking-tighter">
                Use Arrow Keys to Navigate
              </p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};
