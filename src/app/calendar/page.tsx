'use client';

import { ChevronLeft, ChevronRight } from 'lucide-react';
import { useDemoState } from '@/hooks/useDemoState';
import { Customer, StepKey } from '@/lib/demo-types';

const STEP_LABELS: Record<StepKey, string> = {
  request: '依頼',
  collect: '回収締切',
  record: '記帳完了',
  check: 'チェック',
  trial_balance: '試算表',
  report: '報告完了',
};

const STEP_COLORS: Record<StepKey, string> = {
  request: 'bg-gray-200 text-gray-600',
  collect: 'bg-yellow-100 text-yellow-700',
  record: 'bg-blue-100 text-blue-700',
  check: 'bg-purple-100 text-purple-700',
  trial_balance: 'bg-indigo-100 text-indigo-700',
  report: 'bg-emerald-100 text-emerald-700',
};

type CalendarEvent = {
  date: string;
  customer: Customer;
  step: StepKey;
  isDone: boolean;
};

const DAY_NAMES = ['日', '月', '火', '水', '木', '金', '土'];

export default function CalendarPage() {
  const { state } = useDemoState();

  const events: CalendarEvent[] = [];
  state.customers.forEach((c) => {
    c.tasks.forEach((t) => {
      if (t.dueDate) {
        events.push({ date: t.dueDate, customer: c, step: t.step, isDone: t.status === 'done' });
      }
    });
  });

  const eventsByDate: Record<string, CalendarEvent[]> = {};
  events.forEach((e) => {
    if (!eventsByDate[e.date]) eventsByDate[e.date] = [];
    eventsByDate[e.date].push(e);
  });

  const year = 2026;
  const month = 4;
  const daysInMonth = 30;
  const firstDayOfWeek = new Date(year, month - 1, 1).getDay();
  const today = '2026-04-22';

  const cells: (number | null)[] = [
    ...Array(firstDayOfWeek).fill(null),
    ...Array.from({ length: daysInMonth }, (_, i) => i + 1),
  ];
  while (cells.length % 7 !== 0) cells.push(null);

  return (
    <div className="flex flex-col h-full overflow-hidden">
      {/* Header */}
      <div className="shrink-0 h-14 flex items-center justify-between px-6 bg-white border-b">
        <h1 className="font-semibold text-gray-800">カレンダー</h1>
        <div className="flex items-center gap-2">
          <button className="p-1.5 hover:bg-gray-100 rounded-lg transition-colors">
            <ChevronLeft size={16} className="text-gray-500" />
          </button>
          <span className="text-sm font-medium text-gray-700 w-20 text-center">2026年4月</span>
          <button className="p-1.5 hover:bg-gray-100 rounded-lg transition-colors">
            <ChevronRight size={16} className="text-gray-500" />
          </button>
        </div>
      </div>

      <div className="flex-1 overflow-auto p-5">
        {/* Day names */}
        <div className="grid grid-cols-7 mb-1">
          {DAY_NAMES.map((d, i) => (
            <div
              key={d}
              className={`text-center text-xs font-medium py-2 ${
                i === 0 ? 'text-red-500' : i === 6 ? 'text-blue-500' : 'text-gray-500'
              }`}
            >
              {d}
            </div>
          ))}
        </div>

        {/* Grid */}
        <div className="grid grid-cols-7 gap-px bg-gray-200 rounded-xl overflow-hidden border border-gray-200">
          {cells.map((day, i) => {
            if (day === null) {
              return <div key={`empty-${i}`} className="bg-gray-50 min-h-[88px]" />;
            }
            const dateStr = `${year}-${String(month).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
            const isToday = dateStr === today;
            const dayEvents = eventsByDate[dateStr] || [];
            const colIndex = i % 7;

            return (
              <div
                key={dateStr}
                className={`min-h-[88px] p-2 ${
                  colIndex === 0 || colIndex === 6 ? 'bg-gray-50/60' : 'bg-white'
                }`}
              >
                <div
                  className={`w-6 h-6 flex items-center justify-center text-xs font-medium rounded-full mb-1 ${
                    isToday
                      ? 'bg-blue-600 text-white'
                      : colIndex === 0
                      ? 'text-red-500'
                      : colIndex === 6
                      ? 'text-blue-500'
                      : 'text-gray-700'
                  }`}
                >
                  {day}
                </div>
                <div className="space-y-0.5">
                  {dayEvents.slice(0, 3).map((e, idx) => (
                    <div
                      key={idx}
                      className={`text-[9px] leading-tight px-1.5 py-0.5 rounded truncate ${
                        e.isDone ? 'bg-gray-100 text-gray-400 line-through' : STEP_COLORS[e.step]
                      }`}
                      title={`${e.customer.name} — ${STEP_LABELS[e.step]}`}
                    >
                      {e.customer.name
                        .replace(/株式会社|合同会社/g, '')
                        .trim()
                        .slice(0, 5)}{' '}
                      {STEP_LABELS[e.step]}
                    </div>
                  ))}
                  {dayEvents.length > 3 && (
                    <div className="text-[9px] text-gray-400 px-1">+{dayEvents.length - 3}件</div>
                  )}
                </div>
              </div>
            );
          })}
        </div>

        {/* Legend */}
        <div className="flex flex-wrap gap-3 mt-4">
          {(Object.keys(STEP_LABELS) as StepKey[]).map((step) => (
            <div key={step} className="flex items-center gap-1.5">
              <span className={`w-2.5 h-2.5 rounded-sm ${STEP_COLORS[step].split(' ')[0]}`} />
              <span className="text-xs text-gray-500">{STEP_LABELS[step]}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
