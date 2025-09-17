
import React from 'react';

export const PlayerIcon: React.FC = () => (
    <svg viewBox="0 0 50 40" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M25 0L50 40H0L25 0Z" fill="url(#player-gradient)"/>
        <path d="M25 10L40 40H10L25 10Z" fill="white"/>
        <path d="M25 20L32.5 35H17.5L25 20Z" fill="url(#player-cockpit)"/>
        <defs>
            <linearGradient id="player-gradient" x1="25" y1="0" x2="25" y2="40" gradientUnits="userSpaceOnUse">
                <stop stopColor="#00FFFF"/>
                <stop offset="1" stopColor="#0077FF"/>
            </linearGradient>
             <linearGradient id="player-cockpit" x1="25" y1="20" x2="25" y2="35" gradientUnits="userSpaceOnUse">
                <stop stopColor="#FF00FF"/>
                <stop offset="1" stopColor="#7F00FF"/>
            </linearGradient>
        </defs>
    </svg>
);
