'use client';

import { Inbox, AlertCircle, CheckCircle2 } from 'lucide-react';
import { useDemoState } from '@/hooks/useDemoState';

export function SummaryCards() {
  const { state } = useDemoState();
  const { customers } = state;

  const pendingDocs = customers.filter((c) =>
    c.requiredDocuments.some((d) => !d.isSubmitted)
  ).length;

  const overdue = customers.filter(
    (c) => c.currentStep === 'request' && (c.daysElapsed ?? 0) >= 5
  ).length;

  const completed = customers.filter((c) => c.currentStep === 'report').length;

  const cards = [
    {
      icon: Inbox,
      label: '資料未提出',
      value: pendingDocs,
      sub: `/${customers.length}顧客`,
      color: 'text-blue-600',
      bg: 'bg-blue-50',
    },
    {
      icon: AlertCircle,
      label: '期限超過',
      value: overdue,
      sub: '要対応',
      color: 'text-red-600',
      bg: 'bg-red-50',
    },
    {
      icon: CheckCircle2,
      label: '本日完了',
      value: completed,
      sub: '先月比+1',
      color: 'text-emerald-600',
      bg: 'bg-emerald-50',
    },
  ];

  return (
    <div className="grid grid-cols-3 gap-3">
      {cards.map(({ icon: Icon, label, value, sub, color, bg }) => (
        <div
          key={label}
          className="rounded-lg border bg-white shadow-sm p-4 flex flex-col gap-2"
        >
          <div className="flex items-center gap-2">
            <div className={`rounded-md p-1.5 ${bg}`}>
              <Icon size={16} className={color} />
            </div>
            <span className="text-xs text-gray-500 font-medium">{label}</span>
          </div>
          <div className="flex items-baseline gap-1">
            <span className={`text-4xl font-bold leading-none ${color}`}>{value}</span>
            <span className="text-xs text-gray-400">{sub}</span>
          </div>
        </div>
      ))}
    </div>
  );
}
