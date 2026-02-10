import React from 'react';

interface ControlsProps {
  onMove: (dx: number, dy: number) => void;
}

const ChevronUp = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m18 15-6-6-6 6"/></svg>
);
const ChevronDown = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m6 9 6 6 6-6"/></svg>
);
const ChevronLeft = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m15 18-6-6 6-6"/></svg>
);
const ChevronRight = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m9 18 6-6-6-6"/></svg>
);

export const Controls: React.FC<ControlsProps> = ({ onMove }) => {
  return (
    <div className="grid grid-cols-3 gap-2 sm:gap-4 p-4 pb-8 max-w-[250px] mx-auto opacity-80 hover:opacity-100 transition-opacity">
      <div />
      <button 
        className="w-16 h-16 sm:w-20 sm:h-20 bg-slate-700/50 hover:bg-slate-600 active:bg-cyan-500 rounded-2xl flex items-center justify-center transition-colors touch-manipulation backdrop-blur-sm border border-slate-600"
        onClick={() => onMove(0, -1)}
        aria-label="Arriba"
      >
        <ChevronUp />
      </button>
      <div />
      <button 
        className="w-16 h-16 sm:w-20 sm:h-20 bg-slate-700/50 hover:bg-slate-600 active:bg-cyan-500 rounded-2xl flex items-center justify-center transition-colors touch-manipulation backdrop-blur-sm border border-slate-600"
        onClick={() => onMove(-1, 0)}
        aria-label="Izquierda"
      >
        <ChevronLeft />
      </button>
      <button 
        className="w-16 h-16 sm:w-20 sm:h-20 bg-slate-700/50 hover:bg-slate-600 active:bg-cyan-500 rounded-2xl flex items-center justify-center transition-colors touch-manipulation backdrop-blur-sm border border-slate-600"
        onClick={() => onMove(0, 1)}
        aria-label="Abajo"
      >
        <ChevronDown />
      </button>
      <button 
        className="w-16 h-16 sm:w-20 sm:h-20 bg-slate-700/50 hover:bg-slate-600 active:bg-cyan-500 rounded-2xl flex items-center justify-center transition-colors touch-manipulation backdrop-blur-sm border border-slate-600"
        onClick={() => onMove(1, 0)}
        aria-label="Derecha"
      >
        <ChevronRight />
      </button>
    </div>
  );
};
