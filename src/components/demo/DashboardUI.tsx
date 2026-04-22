'use client';

import { SummaryCards } from './SummaryCards';
import { KanbanBoard } from './KanbanBoard';
import { CustomerDetail } from './CustomerDetail';

export function DashboardUI() {
  return (
    <div className="flex flex-col gap-4 h-full lg:h-full rounded-lg border shadow-sm bg-white p-4 overflow-y-auto">
      <SummaryCards />
      <div>
        <p className="text-xs font-semibold text-gray-500 mb-2">今月の進捗マップ</p>
        <KanbanBoard />
      </div>
      <CustomerDetail />
    </div>
  );
}
