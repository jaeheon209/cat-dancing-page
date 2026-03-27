import { useState, useCallback } from 'react';

export function useAnimation(initialState = true) {
  const [isPlaying, setIsPlaying] = useState(initialState);

  const toggle = useCallback(() => {
    setIsPlaying(prev => !prev);
  }, []);

  return { isPlaying, toggle };
}
