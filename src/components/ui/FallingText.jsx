import React, { useEffect, useRef, useState } from 'react';

const FallingText = ({ words = [], trigger = false, delay = 200 }) => {
  const [visibleWords, setVisibleWords] = useState([]);
  const hasTriggered = useRef(false);

  useEffect(() => {
    if (trigger && !hasTriggered.current && words && words.length > 0) {
      hasTriggered.current = true;

      words.forEach((word, index) => {
        setTimeout(() => {
          setVisibleWords(prev => [...prev, word]);
        }, index * delay);
      });
    }
  }, [trigger, words, delay]);

  return (
    <div className="flex flex-wrap gap-3">
      {words?.map((word, index) => (
        <span
          key={index}
          className={`falling-text text-sm md:text-base px-3 py-1 rounded-full border border-white/20 bg-white/5 backdrop-blur-sm ${visibleWords.includes(word) ? 'opacity-100' : 'opacity-0'
            }`}
          style={{
            animationDelay: visibleWords.includes(word) ? '0s' : `${index * delay}ms`
          }}
        >
          {word}
        </span>
      ))}
    </div>
  );
};

export default FallingText;
