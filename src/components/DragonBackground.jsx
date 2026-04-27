import React, { useEffect, useRef } from 'react';
import { initDragon } from '../lib/dragonEngine';

export const DragonBackground = () => {
  const canvasRef = useRef(null);

  useEffect(() => {
    if (!canvasRef.current) return;
    
    // Initialize the dragon engine and get the cleanup function
    const cleanup = initDragon(canvasRef.current);
    
    return () => {
      if (cleanup) cleanup();
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="absolute top-0 left-0 w-full h-full z-0 pointer-events-none"
      style={{ display: 'block', outline: 'none' }}
    />
  );
};
