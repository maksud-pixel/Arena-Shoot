
import React from 'react';
import type { Target as TargetType } from '../types';
import { TARGET_WIDTH, TARGET_HEIGHT } from '../constants';
import { AlienIcon1 } from './icons/AlienIcon1';
import { AlienIcon2 } from './icons/AlienIcon2';

interface TargetProps {
  target: TargetType;
}

const ALIEN_COMPONENTS = [AlienIcon1, AlienIcon2];

export const Target: React.FC<TargetProps> = ({ target }) => {
  const AlienComponent = ALIEN_COMPONENTS[target.type - 1] || AlienIcon1;

  return (
    <div
      className="absolute"
      style={{
        width: TARGET_WIDTH,
        height: TARGET_HEIGHT,
        transform: `translate(${target.x}px, ${target.y}px)`,
        filter: 'drop-shadow(0 0 5px #f0f)',
      }}
    >
      <AlienComponent />
    </div>
  );
};
