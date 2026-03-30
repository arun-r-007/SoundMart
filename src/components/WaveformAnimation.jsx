// Waveform Animation Component
// Pure CSS animation for speaking indicator

import React from 'react';

export function WaveformAnimation({
  isActive = true,
  barCount = 20,
  minHeight = 4,
  maxHeight = 40,
  color = 'bg-blue-500',
  className = ''
}) {
  const bars = [...Array(barCount)];

  return (
    <div className={`flex items-center justify-center gap-1 ${className}`}>
      {bars.map((_, index) => (
        <div
          key={index}
          className={`${color} rounded-full transition-all duration-300 ease-out`}
          style={{
            width: '3px',
            minHeight: `${minHeight}px`,
            height: isActive ? `${Math.random() * (maxHeight - minHeight) + minHeight}px` : `${minHeight}px`,
            animation: isActive
              ? `waveform ${0.6 + Math.random() * 0.4}s ease-in-out ${index * 0.05}s infinite alternate`
              : 'none'
          }}
        ></div>
      ))}
      <style jsx>{`
        @keyframes waveform {
          0% {
            height: ${minHeight}px;
            opacity: 0.7;
          }
          100% {
            height: ${maxHeight}px;
            opacity: 1;
          }
        }
      `}</style>
    </div>
  );
}

// Circular waveform variant
export function CircularWaveform({
  isActive = true,
  radius = 30,
  className = ''
}) {
  const itemCount = 12;

  return (
    <div className={`relative ${className}`} style={{ width: radius * 2, height: radius * 2 }}>
      {[...Array(itemCount)].map((_, i) => {
        const angle = (i * (360 / itemCount) - 90) * (Math.PI / 180);
        const x = Math.cos(angle) * radius;
        const y = Math.sin(angle) * radius;

        return (
          <div
            key={i}
            className="absolute w-2 h-2 bg-blue-500 rounded-full transform transition-all duration-300"
            style={{
              left: `calc(50% + ${x}px - 4px)`,
              top: `calc(50% + ${y}px - 4px)`,
              opacity: isActive ? 0.5 + Math.random() * 0.5 : 0.3,
              transform: `scale(${isActive ? 0.8 + Math.random() * 0.5 : 0.6})`,
              animation: isActive
                ? `pulse-ring ${0.5 + Math.random() * 0.3}s ease-in-out ${i * 0.05}s infinite`
                : 'none'
            }}
          ></div>
        );
      })}
      <style jsx>{`
        @keyframes pulse-ring {
          0%, 100% {
            opacity: 0.3;
            transform: scale(0.6);
          }
          50% {
            opacity: 1;
            transform: scale(1);
          }
        }
      `}</style>
    </div>
  );
}

export default WaveformAnimation;
