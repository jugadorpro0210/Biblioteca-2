import React from 'react';
import { Position } from '../types';

interface MazeGridProps {
  maze: number[][];
  playerPos: Position;
  goalPos: Position;
}

export const MazeGrid: React.FC<MazeGridProps> = ({ maze, playerPos, goalPos }) => {
  if (!maze || maze.length === 0) return null;

  const height = maze.length;
  const width = maze[0].length;

  return (
    <div className="relative flex-1 w-full max-w-3xl flex items-center justify-center p-2 sm:p-4">
      <div 
        className="w-full aspect-square max-h-full max-w-full grid border-4 border-slate-700 rounded-lg overflow-hidden shadow-2xl bg-slate-800"
        style={{
          gridTemplateColumns: `repeat(${width}, minmax(0, 1fr))`,
          gridTemplateRows: `repeat(${height}, minmax(0, 1fr))`
        }}
      >
        {maze.map((row, y) => (
          row.map((cell, x) => {
            const isPlayer = playerPos.x === x && playerPos.y === y;
            const isGoal = goalPos.x === x && goalPos.y === y;
            const isWall = cell === 1;

            return (
              <div 
                key={`${x}-${y}`} 
                className={`w-full h-full relative ${isWall ? 'bg-slate-700' : 'bg-slate-900'}`}
              >
                {/* Goal */}
                {isGoal && !isPlayer && (
                  <div className="absolute inset-1 sm:inset-1.5 bg-green-500 rounded-full animate-pulse shadow-[0_0_10px_rgba(34,197,94,0.7)]" />
                )}
                
                {/* Player */}
                {isPlayer && (
                  <div className="absolute inset-0.5 sm:inset-1 bg-cyan-400 rounded-md sm:rounded-lg shadow-[0_0_15px_rgba(34,211,238,0.8)] z-10 transition-all duration-75" />
                )}
              </div>
            );
          })
        ))}
      </div>
    </div>
  );
};
