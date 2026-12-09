import { ArrowLeftRight, ArrowUpDown } from 'lucide-react';
import { useState } from 'react';

interface SwapButtonProps {
  onSwap: () => void;
}

export function SwapButton({ onSwap }: SwapButtonProps) {
  const [rotated, setRotated] = useState(false);

  const handleClick = () => {
    setRotated((prev) => !prev);
    onSwap();
  };

  return (
    <div className="flex items-center justify-center">
      <button
        type="button"
        onClick={handleClick}
        aria-label="Swap source and target units"
        title="Swap units"
        className="inline-flex items-center justify-center w-11 h-11 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-200 hover:border-indigo-400 dark:hover:border-indigo-500 hover:text-indigo-600 dark:hover:text-indigo-400 hover:bg-indigo-50/50 dark:hover:bg-indigo-950/40 transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 active:scale-95"
      >
        <span
          className={`inline-flex transition-transform duration-200 ${
            rotated ? 'rotate-180' : 'rotate-0'
          }`}
        >
          <ArrowLeftRight className="hidden md:block w-5 h-5" aria-hidden="true" />
          <ArrowUpDown className="block md:hidden w-5 h-5" aria-hidden="true" />
        </span>
      </button>
    </div>
  );
}
