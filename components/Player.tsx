
import React from 'react';
import type { Position } from '../types';
import { PLAYER_WIDTH, PLAYER_HEIGHT } from '../constants';
import { PlayerIcon } from './icons/PlayerIcon';

interface PlayerProps {
  pos: Position;
}

export const Player: React.FC<PlayerProps> = ({ pos }) => {
  return (
    <div
      className="absolute"
      style={{
        width: PLAYER_WIDTH,
        height: PLAYER_HEIGHT,
        transform: `translate(${pos.x}px, ${pos.y}px)`,
        filter: 'drop-shadow(0 0 5px #0ff)',
      }}
    >
        <PlayerIcon />
    </div>
  );
};
