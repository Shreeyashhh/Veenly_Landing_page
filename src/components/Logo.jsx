import React, { useState, useEffect } from 'react';

export const LogoIcon = ({ className = "", size = 32 }) => {
  const [activeTheme, setActiveTheme] = useState('dark');

  useEffect(() => {
    // Detect theme on mount
    const currentTheme = document.documentElement.getAttribute('data-theme') || 'dark';
    setActiveTheme(currentTheme);

    // Watch for theme changes
    const observer = new MutationObserver(() => {
      const updatedTheme = document.documentElement.getAttribute('data-theme') || 'dark';
      setActiveTheme(updatedTheme);
    });

    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ['data-theme']
    });

    return () => observer.disconnect();
  }, []);

  return (
    <div 
      style={{
        width: `${size}px`,
        height: `${size}px`,
        overflow: 'hidden',
        position: 'relative',
        display: 'inline-flex',
        alignItems: 'center',
        justifyContent: 'center'
      }} 
      className={className}
    >
      {activeTheme === 'dark' ? (
        // Dark theme: Use dark bg logo (which is just the V icon on black) with mix-blend-mode: screen to make black transparent
        <img 
          src="/veenly_logo_dark.jpg" 
          alt="Veenly logo"
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'contain',
            mixBlendMode: 'screen',
            transform: 'scale(1.15)' // Scale slightly for details
          }}
        />
      ) : (
        // Light theme: Use light bg logo. Crop the bottom "VEENLY" text by offset and scaling.
        <div style={{ width: '100%', height: '100%', position: 'relative', overflow: 'hidden' }}>
          <img 
            src="/veenly_logo_light.jpg" 
            alt="Veenly logo"
            style={{
              width: '100%',
              height: '145%', // Taller to push text off-screen
              position: 'absolute',
              top: '-15%', // Crop bottom part
              left: 0,
              objectFit: 'contain',
              mixBlendMode: 'multiply'
            }}
          />
        </div>
      )}
    </div>
  );
};

export const Logo = ({ size = 32, showText = true }) => {
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', textDecoration: 'none' }}>
      <LogoIcon size={size} />
      {showText && (
        <span style={{ 
          fontFamily: 'var(--font-heading)', 
          fontWeight: 800, 
          fontSize: `${size * 0.65}px`, 
          letterSpacing: '0.15em',
          textTransform: 'uppercase',
          background: 'var(--gradient-accent)',
          WebkitBackgroundClip: 'text',
          WebkitTextFillColor: 'transparent',
          backgroundClip: 'text'
        }}>
          Veenly
        </span>
      )}
    </div>
  );
};

export default Logo;
