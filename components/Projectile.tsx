
import React from 'react';
import type { Position } from '../types';
import { PROJECTILE_WIDTH, PROJECTILE_HEIGHT } from '../constants';

interface ProjectileProps {
  pos: Position;
}

export const Projectile: React.FC<ProjectileProps> = ({ pos }) => {
  return (
    <div
      className="absolute bg-cyan-300 rounded-full"
      style={{
        width: PROJECTILE_WIDTH,
        height: PROJECTILE_HEIGHT,
        transform: `translate(${pos.x}px, ${pos.y}px)`,
        boxShadow: '0 0 8px 2px #0ff',
      }}
    />
  );
};
