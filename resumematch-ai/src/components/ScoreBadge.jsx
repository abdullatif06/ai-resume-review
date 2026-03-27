export default function ScoreBadge({ score, className = '' }) {
  const getStyles = (score) => {
    if (score >= 80) return 'bg-emerald-100 text-emerald-600 border-emerald-500/20';
    if (score >= 50) return 'bg-amber-100 text-amber-600 border-amber-500/20';
    return 'bg-coral-100 text-coral-600 border-coral-500/20';
  };

  return (
    <div className={`px-3 py-1 rounded-pill text-xs font-bold border ${getStyles(score)} ${className}`}>
      {score}% Match
    </div>
  );
}
