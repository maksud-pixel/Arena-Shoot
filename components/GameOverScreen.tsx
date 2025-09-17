
import React from 'react';

interface GameOverScreenProps {
  score: number;
  onRestart: () => void;
}

export const GameOverScreen: React.FC<GameOverScreenProps> = ({ score, onRestart }) => {
  return (
    <div className="absolute inset-0 bg-black bg-opacity-70 flex flex-col items-center justify-center text-center p-4">
      <h2 className="text-6xl font-black text-red-500 mb-4" style={{ textShadow: '0 0 10px #f00, 0 0 20px #f00' }}>
        GAME OVER
      </h2>
      <p className="text-3xl text-white mb-2">Final Score:</p>
      <p className="text-5xl font-bold text-cyan-400 mb-8" style={{ textShadow: '0 0 10px #0ff' }}>
        {score}
      </p>
      <button
        onClick={onRestart}
        className="px-8 py-4 bg-fuchsia-500 text-white font-bold text-2xl rounded-md border-2 border-fuchsia-300 transition-all duration-300
                   hover:bg-fuchsia-600 hover:scale-110"
        style={{
          boxShadow: '0 0 10px #f0f, 0 0 20px #f0f, inset 0 0 10px #f0f',
        }}
      >
        PLAY AGAIN
      </button>
    </div>
  );
};
