'use client';

import { useState, useEffect } from 'react';

interface AnimatedHeadingProps {
  text: string;
  className?: string;
  charDelay?: number;
  initialDelay?: number;
  duration?: number;
}

export function AnimatedHeading({
  text,
  className = '',
  charDelay = 30,
  initialDelay = 200,
  duration = 500,
}: AnimatedHeadingProps) {
  const [animatedChars, setAnimatedChars] = useState<boolean[]>([]);

  useEffect(() => {
    let totalChars = 0;

    // Count total characters across all lines
    const lines = text.split('\n');
    lines.forEach((line) => {
      totalChars += line.length;
    });

    // Initialize all as false (not animated yet)
    const chars = new Array(totalChars).fill(false);
    setAnimatedChars(chars);

    // Animate each character with staggered delay
    let charIndex = 0;
    lines.forEach((line, lineIndex) => {
      for (let i = 0; i < line.length; i++) {
        const delay = initialDelay + lineIndex * line.length * charDelay + i * charDelay;
        setTimeout(() => {
          setAnimatedChars((prev) => {
            const newChars = [...prev];
            newChars[charIndex + i] = true;
            return newChars;
          });
        }, delay);
      }
      charIndex += line.length;
    });
  }, [text, charDelay, initialDelay]);

  return (
    <div className={className}>
      {text.split('\n').map((line, lineIndex) => (
        <div key={lineIndex}>
          {line.split('').map((char, charIndex) => {
            let globalCharIndex = 0;
            // Calculate global index up to this character
            const lines = text.split('\n');
            for (let i = 0; i < lineIndex; i++) {
              globalCharIndex += lines[i].length;
            }
            globalCharIndex += charIndex;

            const isAnimated = animatedChars[globalCharIndex] || false;

            return (
              <span
                key={`${lineIndex}-${charIndex}`}
                className="inline-block transition-all"
                style={{
                  opacity: isAnimated ? 1 : 0,
                  transform: isAnimated ? 'translateX(0)' : 'translateX(-18px)',
                  transitionDuration: `${duration}ms`,
                  letterSpacing: '-0.04em',
                }}
              >
                {char === ' ' ? '\u00A0' : char}
              </span>
            );
          })}
        </div>
      ))}
    </div>
  );
}
