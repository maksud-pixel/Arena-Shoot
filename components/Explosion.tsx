
import React from 'react';
import type { Position } from '../types';
import { TARGET_WIDTH, TARGET_HEIGHT } from '../constants';
import { ExplosionIcon } from './icons/ExplosionIcon';

interface ExplosionProps {
  pos: Position;
}

export const Explosion: React.FC<ExplosionProps> = ({ pos }) => {
  return (
    <div
      className="absolute"
      style={{
        width: TARGET_WIDTH * 1.5,
        height: TARGET_HEIGHT * 1.5,
        transform: `translate(${pos.x - TARGET_WIDTH * 0.25}px, ${pos.y - TARGET_HEIGHT * 0.25}px)`,
      }}
    >
        <ExplosionIcon />
    </div>
  );
};
