import React from 'react';

export default function ScoreBadge({ score, className = '' }) {
  let bgColor = '';
  let textColor = '';

  if (score >= 80) {
    bgColor = 'bg-[#E1F5EE]';
    textColor = 'text-[#085041]';
  } else if (score >= 50) {
    bgColor = 'bg-[#FAEEDA]';
    textColor = 'text-[#633806]';
  } else {
    bgColor = 'bg-[#FCEBEB]';
    textColor = 'text-[#791F1F]';
  }

  return (
    <span className={`inline-flex items-center justify-center px-3 py-1 rounded-pill text-xs font-semibold tracking-wide ${bgColor} ${textColor} ${className}`}>
      {score}% Match
    </span>
  );
}
