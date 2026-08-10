import React from 'react';

interface TruthGaugeProps {
  score: number; // 0 to 100
  size?: number;
}

export const TruthGauge: React.FC<TruthGaugeProps> = ({ score, size = 160 }) => {
  const normalizedScore = Math.min(100, Math.max(0, score));
  
  // Calculate SVG arc properties for a semicircle (180 degrees)
  const strokeWidth = 14;
  const radius = (size - strokeWidth) / 2;
  const circumference = Math.PI * radius; // Half circle
  const strokeDashoffset = circumference - (normalizedScore / 100) * circumference;

  let gaugeColor = 'text-emerald-500';
  let badgeLabel = 'HIGHLY AUTHENTIC';
  let badgeBg = 'bg-emerald-950 text-emerald-400 border-emerald-800';

  if (normalizedScore >= 80) {
    gaugeColor = 'text-emerald-400';
    badgeLabel = 'VERIFIED AUTHENTIC';
    badgeBg = 'bg-emerald-950 text-emerald-300 border-emerald-800/80';
  } else if (normalizedScore >= 60) {
    gaugeColor = 'text-emerald-300';
    badgeLabel = 'MOSTLY TRUE';
    badgeBg = 'bg-emerald-950/80 text-emerald-300 border-emerald-800';
  } else if (normalizedScore >= 40) {
    gaugeColor = 'text-amber-400';
    badgeLabel = 'PARTIALLY TRUE / SATIRE';
    badgeBg = 'bg-amber-950 text-amber-300 border-amber-800';
  } else if (normalizedScore >= 20) {
    gaugeColor = 'text-orange-500';
    badgeLabel = 'HIGHLY MISLEADING';
    badgeBg = 'bg-orange-950 text-orange-300 border-orange-800';
  } else {
    gaugeColor = 'text-rose-500';
    badgeLabel = 'FABRICATED / FAKE NEWS';
    badgeBg = 'bg-rose-950 text-rose-300 border-rose-800';
  }

  return (
    <div className="flex flex-col items-center justify-center p-2">
      <div className="relative flex items-center justify-center" style={{ width: size, height: size / 2 + 20 }}>
        <svg
          width={size}
          height={size / 2 + 10}
          viewBox={`0 0 ${size} ${size / 2 + 10}`}
          className="overflow-visible"
        >
          {/* Background Arc */}
          <path
            d={`M ${strokeWidth / 2} ${size / 2} A ${radius} ${radius} 0 0 1 ${size - strokeWidth / 2} ${size / 2}`}
            fill="none"
            stroke="#1e293b"
            strokeWidth={strokeWidth}
            strokeLinecap="round"
          />

          {/* Active Progress Arc */}
          <path
            d={`M ${strokeWidth / 2} ${size / 2} A ${radius} ${radius} 0 0 1 ${size - strokeWidth / 2} ${size / 2}`}
            fill="none"
            stroke="currentColor"
            strokeWidth={strokeWidth}
            strokeDasharray={circumference}
            strokeDashoffset={strokeDashoffset}
            strokeLinecap="round"
            className={`${gaugeColor} transition-all duration-1000 ease-out`}
          />
        </svg>

        {/* Center Score Text */}
        <div className="absolute bottom-0 flex flex-col items-center justify-center">
          <span className="text-3xl font-black text-white tracking-tight font-mono">
            {normalizedScore}%
          </span>
          <span className="text-[10px] uppercase font-semibold tracking-wider text-slate-400">
            Truth Score
          </span>
        </div>
      </div>

      {/* Label Badge */}
      <div className={`mt-2 px-3 py-1 rounded-full text-xs font-bold border ${badgeBg}`}>
        {badgeLabel}
      </div>
    </div>
  );
};
