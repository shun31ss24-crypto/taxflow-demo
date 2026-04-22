'use client';

import { useDemoState } from '@/hooks/useDemoState';
import { CustomerCard } from './CustomerCard';
import { StepKey } from '@/lib/demo-types';

const COLUMNS: { key: StepKey | 'done'; label: string; steps: StepKey[] }[] = [
  { key: 'request', label: '資料依頼', steps: ['request'] },
  { key: 'collect', label: '資料回収', steps: ['collect'] },
  { key: 'record', label: '記帳', steps: ['record'] },
  { key: 'check', label: 'チェック', steps: ['check', 'trial_balance'] },
  { key: 'done', label: '完了', steps: ['report'] },
];

export function KanbanBoard() {
  const { state } = useDemoState();

  return (
    <div className="flex gap-3 overflow-x-auto pb-2">
      {COLUMNS.map(({ key, label, steps }) => {
        const customers = state.customers.filter((c) => steps.includes(c.currentStep));
        return (
          <div
            key={key}
            className="flex-shrink-0 w-44 rounded-lg bg-slate-100 p-3 flex flex-col gap-2 min-h-[400px]"
          >
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold text-gray-600">{label}</span>
              <span className="flex h-5 w-5 items-center justify-center rounded-full bg-slate-300 text-[10px] font-bold text-gray-600">
                {customers.length}
              </span>
            </div>
            <div className="flex flex-col gap-2 overflow-y-auto">
              {customers.map((c) => (
                <CustomerCard key={c.id} customer={c} />
              ))}
            </div>
          </div>
        );
      })}
    </div>
  );
}
