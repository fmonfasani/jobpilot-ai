export default function ScoreBadge({ score }: { score: number }) {
  const getColor = (score: number) => {
    if (score >= 80) return 'bg-green-100 text-green-800';
    if (score >= 60) return 'bg-yellow-100 text-yellow-800';
    return 'bg-red-100 text-red-800';
  };

  return (
    <span className={`px-3 py-1 rounded-full text-sm font-semibold ${getColor(score)}`}>
      {score}
    </span>
  );
}
