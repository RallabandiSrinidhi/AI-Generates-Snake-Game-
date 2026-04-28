import { useState, useEffect, useCallback, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Trophy, RefreshCw, Play } from 'lucide-react';

const GRID_SIZE = 20;
const INITIAL_SNAKE = [
  { x: 10, y: 10 },
  { x: 10, y: 11 },
  { x: 10, y: 12 },
];
const INITIAL_DIRECTION = { x: 0, y: -1 };

export default function SnakeGame() {
  const [snake, setSnake] = useState(INITIAL_SNAKE);
  const [food, setFood] = useState({ x: 5, y: 5 });
  const [direction, setDirection] = useState(INITIAL_DIRECTION);
  const [isGameOver, setIsGameOver] = useState(false);
  const [score, setScore] = useState(0);
  const [highScore, setHighScore] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [speed, setSpeed] = useState(150);

  const gameLoopRef = useRef<number | null>(null);

  const getRandomFood = useCallback(() => {
    let newFood;
    while (true) {
      newFood = {
        x: Math.floor(Math.random() * GRID_SIZE),
        y: Math.floor(Math.random() * GRID_SIZE),
      };
      // Don't spawn food on snake body
      const onSnake = snake.some(segment => segment.x === newFood.x && segment.y === newFood.y);
      if (!onSnake) break;
    }
    return newFood;
  }, [snake]);

  const resetGame = () => {
    setSnake(INITIAL_SNAKE);
    setDirection(INITIAL_DIRECTION);
    setScore(0);
    setIsGameOver(false);
    setIsPlaying(true);
    setFood(getRandomFood());
    setSpeed(150);
  };

  const moveSnake = useCallback(() => {
    if (isGameOver || !isPlaying) return;

    setSnake(prevSnake => {
      const head = prevSnake[0];
      const newHead = {
        x: (head.x + direction.x + GRID_SIZE) % GRID_SIZE,
        y: (head.y + direction.y + GRID_SIZE) % GRID_SIZE,
      };

      // Check collision with self
      if (prevSnake.some((segment, index) => index !== 0 && segment.x === newHead.x && segment.y === newHead.y)) {
        setIsGameOver(true);
        setIsPlaying(false);
        if (score > highScore) setHighScore(score);
        return prevSnake;
      }

      const newSnake = [newHead, ...prevSnake];

      // Check if food eaten
      if (newHead.x === food.x && newHead.y === food.y) {
        setScore(s => s + 10);
        setFood(getRandomFood());
        setSpeed(prev => Math.max(prev - 2, 60)); // Increase speed
        return newSnake;
      }

      newSnake.pop();
      return newSnake;
    });
  }, [direction, food, isGameOver, isPlaying, score, highScore, getRandomFood]);

  useEffect(() => {
    if (isPlaying && !isGameOver) {
      gameLoopRef.current = window.setInterval(moveSnake, speed);
    } else if (gameLoopRef.current) {
      clearInterval(gameLoopRef.current);
    }
    return () => {
      if (gameLoopRef.current) clearInterval(gameLoopRef.current);
    };
  }, [isPlaying, isGameOver, moveSnake, speed]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      switch (e.key) {
        case 'ArrowUp':
        case 'w':
          if (direction.y !== 1) setDirection({ x: 0, y: -1 });
          break;
        case 'ArrowDown':
        case 's':
          if (direction.y !== -1) setDirection({ x: 0, y: 1 });
          break;
        case 'ArrowLeft':
        case 'a':
          if (direction.x !== 1) setDirection({ x: -1, y: 0 });
          break;
        case 'ArrowRight':
        case 'd':
          if (direction.x !== -1) setDirection({ x: 1, y: 0 });
          break;
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [direction]);

  return (
    <div className="flex flex-col items-center gap-6 p-4">
      <div className="flex justify-between w-full max-w-[400px] font-mono text-sm uppercase tracking-widest px-2">
        <div className="flex flex-col gap-1">
          <span className="text-slate-500">Score</span>
          <span className="text-neon-pink neon-text-pink text-xl font-bold">{score.toString().padStart(4, '0')}</span>
        </div>
        <div className="flex flex-col gap-1 items-end">
          <span className="text-slate-500">High Score</span>
          <span className="text-neon-green neon-text-green text-xl font-bold">{highScore.toString().padStart(4, '0')}</span>
        </div>
      </div>

      <div className="relative group">
        {/* Game Board */}
        <div 
          className="grid gap-0 bg-slate-900 neon-border-green rounded-lg overflow-hidden backdrop-blur-xl bg-opacity-40"
          style={{ 
            gridTemplateColumns: `repeat(${GRID_SIZE}, 1fr)`,
            width: 'min(90vw, 400px)',
            height: 'min(90vw, 400px)',
          }}
        >
          {Array.from({ length: GRID_SIZE * GRID_SIZE }).map((_, i) => {
            const x = i % GRID_SIZE;
            const y = Math.floor(i / GRID_SIZE);
            const isSnakeHead = snake[0].x === x && snake[0].y === y;
            const isSnakeBody = snake.slice(1).some(s => s.x === x && s.y === y);
            const isFood = food.x === x && food.y === y;

            return (
              <div 
                key={i}
                className={`relative border-[0.5px] border-white/5 transition-all duration-300 ${
                  isSnakeHead ? 'bg-neon-green shadow-[0_0_15px_#39FF14]' : 
                  isSnakeBody ? 'bg-neon-green/40' : 
                  isFood ? 'bg-neon-pink shadow-[0_0_20px_#FF007F] animate-pulse rounded-full m-1' : ''
                }`}
              />
            );
          })}
        </div>

        {/* Overlays */}
        <AnimatePresence>
          {!isPlaying && !isGameOver && (
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 z-10 flex flex-col items-center justify-center bg-slate-950/80 backdrop-blur-sm rounded-lg"
            >
              <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                onClick={resetGame}
                className="group flex flex-col items-center gap-4 text-neon-green"
              >
                <div className="p-6 rounded-full border-2 border-neon-green bg-neon-green/10 group-hover:bg-neon-green/20 transition-all shadow-[0_0_20px_rgba(57,255,20,0.3)]">
                  <Play size={48} fill="currentColor" />
                </div>
                <span className="font-mono tracking-[0.3em] font-bold text-xl">START GAME</span>
              </motion.button>
              <p className="mt-8 text-slate-500 font-mono text-[10px] uppercase tracking-widest text-center">
                Use Arrow keys or WASD to control
              </p>
            </motion.div>
          )}

          {isGameOver && (
            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="absolute inset-0 z-20 flex flex-col items-center justify-center bg-red-950/80 backdrop-blur-md rounded-lg p-8"
            >
              <div className="neon-border-pink p-8 rounded-2xl bg-slate-950/90 flex flex-col items-center">
                <Trophy className="text-neon-pink mb-4" size={48} />
                <h2 className="text-4xl font-black text-white italic tracking-tighter mb-2">GAME OVER</h2>
                <div className="flex gap-8 my-6">
                  <div className="text-center">
                    <p className="text-[10px] text-slate-500 uppercase tracking-widest">Final Score</p>
                    <p className="text-2xl font-mono text-neon-pink">{score}</p>
                  </div>
                  <div className="text-center border-l border-white/10 pl-8">
                    <p className="text-[10px] text-slate-500 uppercase tracking-widest">Best</p>
                    <p className="text-2xl font-mono text-neon-green">{highScore}</p>
                  </div>
                </div>
                <button
                  onClick={resetGame}
                  className="w-full flex items-center justify-center gap-2 bg-neon-pink text-white py-3 px-6 rounded-lg hover:bg-opacity-80 transition-all font-bold uppercase tracking-widest text-sm shadow-[0_0_20px_rgba(255,0,127,0.4)]"
                >
                  <RefreshCw size={16} /> Try Again
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Controls Helper */}
      <div className="flex gap-4 opacity-50">
        <div className="grid grid-cols-3 gap-1">
          <div /> <kbd className="border border-white/20 rounded px-2 py-1 text-[10px] bg-white/5">W</kbd> <div />
          <kbd className="border border-white/20 rounded px-2 py-1 text-[10px] bg-white/5">A</kbd>
          <kbd className="border border-white/20 rounded px-2 py-1 text-[10px] bg-white/5">S</kbd>
          <kbd className="border border-white/20 rounded px-2 py-1 text-[10px] bg-white/5">D</kbd>
        </div>
      </div>
    </div>
  );
}
