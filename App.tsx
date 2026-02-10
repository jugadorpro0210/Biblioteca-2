import React, { useState, useEffect, useCallback } from 'react';
import { Position, GameStatus, LevelData } from './types';
import { generateMaze } from './utils/mazeGenerator';
import { MazeGrid } from './components/MazeGrid';
import { Controls } from './components/Controls';

const MAX_LEVEL = 10;

const App: React.FC = () => {
  const [status, setStatus] = useState<GameStatus>('menu');
  const [level, setLevel] = useState<number>(1);
  const [levelData, setLevelData] = useState<LevelData | null>(null);
  const [playerPos, setPlayerPos] = useState<Position>({ x: 1, y: 1 });

  // Function to load a specific level
  const loadLevel = useCallback((targetLevel: number) => {
    // Increase size based on level. 
    // L1: 9x9, L10: 27x27
    const size = 7 + (targetLevel * 2);
    const newMaze = generateMaze(size, size);
    
    setLevelData(newMaze);
    setPlayerPos({ ...newMaze.start });
    setLevel(targetLevel);
    setStatus('playing');
  }, []);

  // Initialize first level when starting from menu
  const startGame = () => {
    loadLevel(1);
  };

  // Handle movement logic
  const movePlayer = useCallback((dx: number, dy: number) => {
    if (status !== 'playing' || !levelData) return;

    setPlayerPos(prev => {
      const newX = prev.x + dx;
      const newY = prev.y + dy;

      // Check bounds and walls
      if (
        newX >= 0 && 
        newX < levelData.width && 
        newY >= 0 && 
        newY < levelData.height &&
        levelData.maze[newY][newX] === 0 // 0 is path
      ) {
        
        // Check win condition for current level
        if (newX === levelData.goal.x && newY === levelData.goal.y) {
          if (level >= MAX_LEVEL) {
            setStatus('game_won');
          } else {
            setStatus('level_complete');
          }
        }
        return { x: newX, y: newY };
      }
      return prev;
    });
  }, [status, levelData, level]);

  // Keyboard controls
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      // Prevent default scrolling for arrow keys
      if (['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight'].includes(e.key)) {
        e.preventDefault();
      }

      switch (e.key) {
        case 'ArrowUp':
        case 'w':
        case 'W':
          movePlayer(0, -1);
          break;
        case 'ArrowDown':
        case 's':
        case 'S':
          movePlayer(0, 1);
          break;
        case 'ArrowLeft':
        case 'a':
        case 'A':
          movePlayer(-1, 0);
          break;
        case 'ArrowRight':
        case 'd':
        case 'D':
          movePlayer(1, 0);
          break;
      }
    };

    window.addEventListener('keydown', handleKeyDown, { passive: false });
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [movePlayer]);

  // Render different states
  if (status === 'menu') {
    return (
      <div className="flex flex-col items-center justify-center h-full space-y-8 p-6 text-center bg-slate-900 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-slate-800 to-slate-950">
        <h1 className="text-5xl md:text-7xl font-black text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-600 drop-shadow-lg">
          Laberinto Mágico
        </h1>
        <p className="text-xl text-slate-300 max-w-md">
          Supera los 10 niveles que aumentan de tamaño y dificultad. ¿Podrás llegar al final?
        </p>
        <button 
          onClick={startGame}
          className="px-8 py-4 bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold text-2xl rounded-full transition-transform hover:scale-105 active:scale-95 shadow-[0_0_20px_rgba(6,182,212,0.5)]"
        >
          Jugar Ahora
        </button>
      </div>
    );
  }

  if (status === 'game_won') {
    return (
      <div className="flex flex-col items-center justify-center h-full space-y-8 p-6 text-center bg-slate-900 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-slate-800 to-slate-950">
        <div className="text-8xl mb-4">🏆</div>
        <h1 className="text-5xl md:text-6xl font-black text-yellow-400 drop-shadow-[0_0_15px_rgba(250,204,21,0.5)]">
          ¡Felicidades!
        </h1>
        <p className="text-xl text-slate-300">
          Has completado los {MAX_LEVEL} niveles del Laberinto Mágico.
        </p>
        <button 
          onClick={startGame}
          className="px-8 py-4 bg-yellow-500 hover:bg-yellow-400 text-slate-950 font-bold text-xl rounded-full transition-transform hover:scale-105 active:scale-95 shadow-[0_0_20px_rgba(234,179,8,0.5)] mt-8"
        >
          Jugar de Nuevo
        </button>
      </div>
    );
  }

  return (
    <div className="flex flex-col h-full bg-slate-950">
      {/* Header */}
      <header className="flex-none p-4 sm:p-6 flex items-center justify-between bg-slate-900 border-b border-slate-800 shrink-0">
        <div>
          <h2 className="text-xl sm:text-2xl font-bold text-cyan-400">Nivel {level}</h2>
          <p className="text-xs sm:text-sm text-slate-400 font-mono tracking-widest uppercase mt-1">Niveles restantes: {MAX_LEVEL - level}</p>
        </div>
        <div className="flex space-x-2">
          {/* Simple progress indicator */}
          {Array.from({ length: 10 }).map((_, i) => (
            <div 
              key={i} 
              className={`w-2 h-2 sm:w-3 sm:h-3 rounded-full ${i < level ? 'bg-cyan-500 shadow-[0_0_5px_rgba(6,182,212,0.8)]' : 'bg-slate-700'}`}
            />
          ))}
        </div>
      </header>

      {/* Main Game Area */}
      <main className="flex-1 flex flex-col items-center justify-center relative min-h-0 overflow-hidden">
        {status === 'level_complete' && (
          <div className="absolute inset-0 z-50 flex items-center justify-center bg-slate-950/80 backdrop-blur-sm">
            <div className="bg-slate-800 p-8 rounded-2xl text-center shadow-2xl border border-slate-700 max-w-sm w-full mx-4 transform animate-bounce shadow-[0_0_40px_rgba(34,197,94,0.3)]">
              <h3 className="text-3xl font-bold text-green-400 mb-4">¡Nivel Completado!</h3>
              <p className="text-slate-300 mb-8">Prepárate para el siguiente desafío...</p>
              <button 
                onClick={() => loadLevel(level + 1)}
                className="w-full py-4 bg-green-500 hover:bg-green-400 text-slate-950 font-bold text-lg rounded-xl transition-all"
              >
                Siguiente Nivel
              </button>
            </div>
          </div>
        )}

        {levelData && (
          <MazeGrid 
            maze={levelData.maze} 
            playerPos={playerPos} 
            goalPos={levelData.goal} 
          />
        )}
      </main>

      {/* Mobile Controls */}
      <footer className="flex-none bg-slate-900 border-t border-slate-800 sm:hidden">
        <Controls onMove={movePlayer} />
      </footer>
      
      {/* Desktop Helper text */}
      <div className="hidden sm:block absolute bottom-4 left-1/2 -translate-x-1/2 text-slate-500 text-sm font-mono tracking-wide">
        Usa las flechas del teclado o WASD para moverte
      </div>
    </div>
  );
};

export default App;
