
import React from 'react';

interface HudProps {
  score: number;
}

export const Hud: React.FC<HudProps> = ({ score }) => {
  return (
    <div className="absolute top-0 left-0 p-4 text-3xl font-bold text-cyan-300" style={{ textShadow: '0 0 5px #0ff' }}>
      SCORE: {score}
    </div>
  );
};
