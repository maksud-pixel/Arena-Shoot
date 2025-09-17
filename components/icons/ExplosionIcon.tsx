
import React from 'react';

export const ExplosionIcon: React.FC = () => (
    <svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
        <circle cx="50" cy="50" r="50" fill="url(#exp-grad1)"/>
        <circle cx="50" cy="50" r="35" fill="url(#exp-grad2)"/>
        <circle cx="50" cy="50" r="20" fill="white"/>
        <defs>
            <radialGradient id="exp-grad1" cx="0.5" cy="0.5" r="0.5" fx="0.5" fy="0.5">
                <stop offset="0%" stopColor="#FFFF00"/>
                <stop offset="60%" stopColor="#FF8800"/>
                <stop offset="100%" stopColor="#FF0000" stopOpacity="0"/>
            </radialGradient>
            <radialGradient id="exp-grad2" cx="0.5" cy="0.5" r="0.5" fx="0.5" fy="0.5">
                <stop offset="0%" stopColor="#FFFFFF"/>
                <stop offset="100%" stopColor="#FFFF00"/>
            </radialGradient>
        </defs>
    </svg>
);
