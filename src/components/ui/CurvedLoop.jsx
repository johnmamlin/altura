import React from 'react';
import './CurvedLoop.css';

const CurvedLoop = ({
  marqueeText,
  className = '',
  curveAmount = 50,
  speed = 20
}) => {
  return (
    <div className={`curved-loop-container ${className}`}>
      <svg
        className="curved-loop-svg"
        viewBox="0 0 1200 200"
        preserveAspectRatio="xMidYMid meet"
      >
        <defs>
          <path
            id="curve"
            d={`M 0,100 Q 600,${100 - curveAmount} 1200,100`}
            fill="none"
          />
        </defs>
        <text className="curved-loop-text">
          <textPath href="#curve" startOffset="25%">
            {marqueeText}
          </textPath>
        </text>
      </svg>
    </div>
  );
};

export default CurvedLoop;
