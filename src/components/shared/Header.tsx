'use client';

import { RotateCcw } from 'lucide-react';
import { useDemoState } from '@/hooks/useDemoState';

export function Header() {
  const { state, reset } = useDemoState();

  return (
    <header className="flex h-14 shrink-0 items-center justify-between border-b bg-white px-4 shadow-sm">
      <div className="flex items-center gap-3">
        <span className="text-lg font-bold text-blue-900 tracking-tight">TaxFlow</span>
        <span className="hidden sm:inline-block text-sm text-gray-500">
          {state.officeName}（デモ）
        </span>
      </div>
      <button
        onClick={reset}
        className="flex items-center gap-1.5 rounded-md border border-gray-200 px-3 py-1.5 text-xs text-gray-600 hover:bg-gray-50 transition-colors"
      >
        <RotateCcw size={13} />
        リセット
      </button>
    </header>
  );
}
