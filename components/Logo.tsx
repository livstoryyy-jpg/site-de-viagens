
'use client';
import React from 'react';
export default function Logo({ size=28 }: { size?: number }){
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" aria-hidden="true">
      <defs>
        <linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#ec4899"/><stop offset="100%" stopColor="#8b5cf6"/>
        </linearGradient>
      </defs>
      <rect x="2" y="14" width="60" height="30" rx="8" fill="url(#g)"/>
      <rect x="8" y="28" width="48" height="8" rx="4" fill="#fff"/>
      <circle cx="20" cy="24" r="6" fill="#fff"/>
    </svg>
  );
}
