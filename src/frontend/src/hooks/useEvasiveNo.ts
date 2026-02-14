import { useState, useRef, useCallback } from 'react';

interface Position {
  x: number;
  y: number;
}

export function useEvasiveNo() {
  const buttonRef = useRef<HTMLButtonElement>(null);
  const [position, setPosition] = useState<Position>({ x: 0, y: 0 });
  const [isInitialized, setIsInitialized] = useState(false);

  const getRandomPosition = useCallback(() => {
    if (!buttonRef.current) return { x: 0, y: 0 };

    // Get viewport dimensions
    const viewportWidth = window.innerWidth;
    const viewportHeight = window.innerHeight;

    // Get button dimensions
    const buttonWidth = buttonRef.current.offsetWidth;
    const buttonHeight = buttonRef.current.offsetHeight;

    // Calculate safe boundaries (with padding from edges)
    const padding = 40;
    const minX = buttonWidth / 2 + padding;
    const maxX = viewportWidth - buttonWidth / 2 - padding;
    const minY = buttonHeight / 2 + padding + 100; // Extra padding from top
    const maxY = viewportHeight - buttonHeight / 2 - padding - 80; // Extra padding from bottom for footer

    // Generate random position within safe boundaries
    const x = Math.random() * (maxX - minX) + minX;
    const y = Math.random() * (maxY - minY) + minY;

    return { x, y };
  }, []);

  const initializePosition = useCallback(() => {
    if (!isInitialized && buttonRef.current) {
      // Set initial position to the right side
      const viewportWidth = window.innerWidth;
      const buttonWidth = buttonRef.current.offsetWidth;
      const initialX = viewportWidth - buttonWidth / 2 - 100;
      const initialY = window.innerHeight / 2;
      
      setPosition({ x: initialX, y: initialY });
      setIsInitialized(true);
    }
  }, [isInitialized]);

  const moveButton = useCallback(() => {
    const newPosition = getRandomPosition();
    setPosition(newPosition);
  }, [getRandomPosition]);

  const handlePointerEnter = useCallback(() => {
    initializePosition();
    moveButton();
  }, [initializePosition, moveButton]);

  const handlePointerDown = useCallback((e: React.PointerEvent) => {
    // Prevent default to stop the click
    e.preventDefault();
    e.stopPropagation();
    initializePosition();
    moveButton();
  }, [initializePosition, moveButton]);

  return {
    position,
    handlePointerEnter,
    handlePointerDown,
    buttonRef,
  };
}
