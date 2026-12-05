import React from 'react';

// Soft light rays rising from a glowing dome, used behind the hero and page headers.
export default function Dawn({ fixed = false }) {
  return (
    <div className={fixed ? 'dawn fixed' : 'dawn'} aria-hidden="true">
      <div className="rays">
        {Array.from({ length: 23 }, (_, i) => (
          <i
            key={i}
            style={{
              '--a': `${(i - 11) * 4.6}deg`,
              '--h': `${62 + ((i * 37) % 38)}%`,
              '--w': `${26 + ((i * 29) % 50)}px`,
              '--d': `${-((i * 1.7) % 8)}s`,
              '--c': i % 3 === 1 ? 'var(--ray2)' : 'var(--ray1)',
            }}
          />
        ))}
      </div>
      <div className="arc a1" />
      <div className="arc a2" />
      <div className="dome" />
      {Array.from({ length: 28 }, (_, i) => (
        <i
          key={i}
          className="mote"
          style={{
            left: `${(i * 61.8) % 100}%`,
            top: `${(i * 38.2 + 7) % 92}%`,
            '--s': `${3 + ((i * 5) % 8)}px`,
            '--t': `${7 + ((i * 3) % 8)}s`,
            '--d': `${-i * 0.9}s`,
            '--c': i % 2 ? 'var(--ray1)' : 'var(--ray2)',
          }}
        />
      ))}
    </div>
  );
}
