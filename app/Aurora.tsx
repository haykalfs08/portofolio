'use client'
import React from 'react';

export default function Aurora({ colorStops = ["#3b0764", "#7c3aed", "#1e1b4b"], blend = 0.6, amplitude = 0.8, speed = 0.4 }) {
  return (
    <div className="w-full h-full relative overflow-hidden" style={{ background: colorStops[0] }}>
      <div 
        className="absolute w-[150%] h-[150%] -top-[25%] -left-[25%] opacity-70"
        style={{
          background: `radial-gradient(ellipse at center, ${colorStops[1]} 0%, transparent 50%), radial-gradient(ellipse at bottom, ${colorStops[2]} 0%, transparent 50%)`,
          filter: 'blur(80px)',
          animation: 'spin 15s linear infinite',
        }}
      />
      <style>{`
        @keyframes spin {
          0% { transform: rotate(0deg) scale(1); }
          50% { transform: rotate(180deg) scale(1.2); }
          100% { transform: rotate(360deg) scale(1); }
        }
      `}</style>
    </div>
  );
}
