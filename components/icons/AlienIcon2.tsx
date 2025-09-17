
import React from 'react';

export const AlienIcon2: React.FC = () => (
    <svg viewBox="0 0 40 30" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M20 0L40 20H0L20 0Z" fill="url(#alien2-body)"/>
        <rect y="20" width="40" height="10" rx="5" fill="url(#alien2-body)"/>
        <circle cx="20" cy="15" r="5" fill="#FF0000" stroke="#FF5555" strokeWidth="2"/>
        <defs>
             <linearGradient id="alien2-body" x1="20" y1="0" x2="20" y2="30" gradientUnits="userSpaceOnUse">
                <stop stopColor="#F0F000"/>
                <stop offset="1" stopColor="#BFAF00"/>
            </linearGradient>
        </defs>
    </svg>
);
