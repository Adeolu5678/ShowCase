import { useState, useEffect } from 'react';

/**
 * Custom hook to generate a progressive typewriter animation.
 *
 * @param text The full string to be typed.
 * @param speed Typing speed per character in milliseconds (default: 38ms).
 * @param startDelay Delay in milliseconds before typing begins (default: 600ms).
 * @returns An object containing the displayed typed text and a boolean flag indicating completion.
 */
export function useTypewriter(
  text: string,
  speed: number = 38,
  startDelay: number = 600
) {
  const [displayed, setDisplayed] = useState('');
  const [done, setDone] = useState(false);

  useEffect(() => {
    // Reset state when text changes
    setDisplayed('');
    setDone(false);

    let index = 0;
    let intervalId: number | undefined;

    const delayTimeoutId = setTimeout(() => {
      intervalId = window.setInterval(() => {
        // We use text.charAt(index) to safely retrieve characters
        setDisplayed((prev) => prev + text.charAt(index));
        index++;

        if (index >= text.length) {
          if (intervalId) window.clearInterval(intervalId);
          setDone(true);
        }
      }, speed);
    }, startDelay);

    return () => {
      clearTimeout(delayTimeoutId);
      if (intervalId) window.clearInterval(intervalId);
    };
  }, [text, speed, startDelay]);

  return { displayed, done };
}
