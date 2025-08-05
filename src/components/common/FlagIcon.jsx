// src/components/FlagIcon.jsx
import React from 'react';

const FlagIcon = ({ size = 24, color = '#4CAF50' }) => (
  <svg 
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke={color}
    strokeWidth="2"
  >
    <path d="M4 15s1-1 4-1 5 2 8 2 4-1 4-1V3s-1 1-4 1-5-2-8-2-4 1-4 1z" />
    <line x1="4" y1="22" x2="4" y2="15" />
  </svg>
);

export default FlagIcon;
