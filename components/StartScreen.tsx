
import React from 'react';

interface StartScreenProps {
  onStart: () => void;
}

export const StartScreen: React.FC<StartScreenProps> = ({ onStart }) => {
  return (
    <div className="absolute inset-0 bg-black bg-opacity-70 flex flex-col items-center justify-center text-center p-4">
      <h1 className="text-6xl font-black text-cyan-400" style={{ textShadow: '0 0 10px #0ff, 0 0 20px #0ff' }}>
        GEMINI
      </h1>
      <h2 className="text-5xl font-black text-white mb-8" style={{ textShadow: '0 0 8px #fff' }}>
        SPACE SHOOTER
      </h2>
      <button
        onClick={onStart}
        className="px-8 py-4 bg-fuchsia-500 text-white font-bold text-2xl rounded-md border-2 border-fuchsia-300 transition-all duration-300
                   hover:bg-fuchsia-600 hover:scale-110"
        style={{
          boxShadow: '0 0 10px #f0f, 0 0 20px #f0f, inset 0 0 10px #f0f',
        }}
      >
        START GAME
      </button>
      <div className="mt-12 text-cyan-300 text-lg">
        <p><span className="font-bold">Controls:</span></p>
        <p>Move: <span className="font-bold">Arrow Keys</span> or <span className="font-bold">A/D</span></p>
        <p>Shoot: <span className="font-bold">Spacebar</span> or <span className="font-bold">Up Arrow</span></p>
      </div>
    </div>
  );
};
