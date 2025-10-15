import { useEffect } from 'react';

interface KeyboardShortcuts {
  onTogglePlay?: () => void;
  onReset?: () => void;
  onStep?: () => void;
}

export function useKeyboardShortcuts({ onTogglePlay, onReset, onStep }: KeyboardShortcuts) {
  useEffect(() => {
    const handleKeyPress = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) {
        return;
      }

      switch (e.key.toLowerCase()) {
        case ' ':
          e.preventDefault();
          onTogglePlay?.();
          break;
        case 'r':
          e.preventDefault();
          onReset?.();
          break;
        case 'arrowright':
        case '.':
          e.preventDefault();
          onStep?.();
          break;
      }
    };

    window.addEventListener('keydown', handleKeyPress);
    return () => window.removeEventListener('keydown', handleKeyPress);
  }, [onTogglePlay, onReset, onStep]);
}
