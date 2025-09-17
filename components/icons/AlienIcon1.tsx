
import React from 'react';

export const AlienIcon1: React.FC = () => (
    <svg viewBox="0 0 40 30" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M5 10C5 4.47715 9.47715 0 15 0H25C30.5228 0 35 4.47715 35 10V20H5V10Z" fill="url(#alien1-head)"/>
        <rect x="10" y="20" width="20" height="5" rx="2.5" fill="url(#alien1-body)"/>
        <circle cx="12" cy="10" r="4" fill="#FF0000" stroke="#FF5555" strokeWidth="2"/>
        <circle cx="28" cy="10" r="4" fill="#FF0000" stroke="#FF5555" strokeWidth="2"/>
        <rect x="0" y="25" width="5" height="5" fill="url(#alien1-body)"/>
        <rect x="35" y="25" width="5" height="5" fill="url(#alien1-body)"/>
        <defs>
            <linearGradient id="alien1-head" x1="20" y1="0" x2="20" y2="20" gradientUnits="userSpaceOnUse">
                <stop stopColor="#FF00FF"/>
                <stop offset="1" stopColor="#BF00BF"/>
            </linearGradient>
            <linearGradient id="alien1-body" x1="20" y1="20" x2="20" y2="25" gradientUnits="userSpaceOnUse">
                <stop stopColor="#FF00FF"/>
                <stop offset="1" stopColor="#BF00BF"/>
            </linearGradient>
        </defs>
    </svg>
);
