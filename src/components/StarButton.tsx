'use client';

interface Props {
  starred: boolean;
  onToggle: () => void;
}

export default function StarButton({ starred, onToggle }: Props) {
  return (
    <button
      onClick={e => {
        e.stopPropagation();
        onToggle();
      }}
      className={`text-2xl transition-all duration-200 hover:scale-110 ${
        starred ? 'text-amber-400 drop-shadow-sm' : 'text-gray-300 hover:text-amber-300'
      }`}
      aria-label={starred ? 'Remove from recipe book' : 'Save to recipe book'}
    >
      {starred ? '\u2605' : '\u2606'}
    </button>
  );
}
