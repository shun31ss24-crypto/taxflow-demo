'use client';

import { useState } from 'react';
import { Search } from 'lucide-react';
import { useDemoState } from '@/hooks/useDemoState';
import { StatusBadge } from '@/components/shared/StatusBadge';
import { StepKey } from '@/lib/demo-types';

const STEP_LABELS: Record<StepKey, string> = {
  request: '依頼中',
  collect: '回収中',
  record: '記帳中',
  check: 'チェック中',
  trial_balance: '試算中',
  report: '完了',
};

const STEP_COLORS: Record<StepKey, string> = {
  request: 'bg-gray-100 text-gray-600',
  collect: 'bg-yellow-100 text-yellow-700',
  record: 'bg-blue-100 text-blue-700',
  check: 'bg-purple-100 text-purple-700',
  trial_balance: 'bg-indigo-100 text-indigo-700',
  report: 'bg-emerald-100 text-emerald-700',
};

const FILTERS: { value: StepKey | 'all'; label: string }[] = [
  { value: 'all', label: '全て' },
  { value: 'request', label: '依頼中' },
  { value: 'collect', label: '回収中' },
  { value: 'record', label: '記帳中' },
  { value: 'check', label: 'チェック中' },
  { value: 'report', label: '完了' },
];

export default function CustomersPage() {
  const { state, setSelectedCustomer } = useDemoState();
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState<StepKey | 'all'>('all');

  const filtered = state.customers
    .filter((c) => c.name.includes(search))
    .filter((c) => filter === 'all' || c.currentStep === filter);

  return (
    <div className="flex flex-col h-full overflow-hidden">
      {/* Header */}
      <div className="shrink-0 h-14 flex items-center justify-between px-6 bg-white border-b">
        <h1 className="font-semibold text-gray-800">顧客管理</h1>
        <div className="relative">
          <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
          <input
            type="text"
            placeholder="顧客名で検索"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="pl-8 pr-3 py-1.5 text-sm border rounded-lg w-44 focus:outline-none focus:ring-1 focus:ring-blue-500"
          />
        </div>
      </div>

      {/* Filter tabs */}
      <div className="shrink-0 flex items-center gap-1.5 px-6 py-2.5 bg-white border-b">
        {FILTERS.map(({ value, label }) => (
          <button
            key={value}
            onClick={() => setFilter(value)}
            className={`px-3 py-1 text-xs rounded-full font-medium transition-colors ${
              filter === value
                ? 'bg-blue-600 text-white'
                : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
            }`}
          >
            {label}
            <span className="ml-1 opacity-60">
              {value === 'all'
                ? state.customers.length
                : state.customers.filter((c) => c.currentStep === value).length}
            </span>
          </button>
        ))}
      </div>

      {/* Table */}
      <div className="flex-1 overflow-auto">
        <table className="w-full">
          <thead className="sticky top-0 bg-gray-50 border-b">
            <tr className="text-left">
              <th className="px-6 py-3 text-xs font-medium text-gray-500">顧客名</th>
              <th className="px-4 py-3 text-xs font-medium text-gray-500">担当者</th>
              <th className="px-4 py-3 text-xs font-medium text-gray-500">月額顧問料</th>
              <th className="px-4 py-3 text-xs font-medium text-gray-500">ステップ</th>
              <th className="px-4 py-3 text-xs font-medium text-gray-500">書類提出</th>
              <th className="px-4 py-3 text-xs font-medium text-gray-500">経過日数</th>
              <th className="px-4 py-3 text-xs font-medium text-gray-500">ステータス</th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-100">
            {filtered.length === 0 ? (
              <tr>
                <td colSpan={7} className="px-6 py-12 text-center text-sm text-gray-400">
                  該当する顧客がありません
                </td>
              </tr>
            ) : (
              filtered.map((c) => {
                const submitted = c.requiredDocuments.filter((d) => d.isSubmitted).length;
                const total = c.requiredDocuments.length;
                const pct = Math.round((submitted / total) * 100);
                return (
                  <tr
                    key={c.id}
                    onClick={() => setSelectedCustomer(c.id)}
                    className="hover:bg-blue-50/40 cursor-pointer transition-colors"
                  >
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-2.5">
                        <span
                          className="w-3 h-3 rounded-full shrink-0"
                          style={{ backgroundColor: c.avatarColor }}
                        />
                        <div>
                          <p className="text-sm font-medium text-gray-800">{c.name}</p>
                          <p className="text-xs text-gray-400">{c.companyNumber}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-4 py-4 text-sm text-gray-600">{c.staffInCharge}</td>
                    <td className="px-4 py-4 text-sm text-gray-600">
                      ¥{c.monthlyFee.toLocaleString()}
                    </td>
                    <td className="px-4 py-4">
                      <span
                        className={`inline-block px-2.5 py-0.5 text-xs rounded-full font-medium ${STEP_COLORS[c.currentStep]}`}
                      >
                        {STEP_LABELS[c.currentStep]}
                      </span>
                    </td>
                    <td className="px-4 py-4">
                      <div className="flex items-center gap-2">
                        <div className="w-20 h-1.5 bg-gray-200 rounded-full overflow-hidden">
                          <div
                            className={`h-full rounded-full ${pct === 100 ? 'bg-emerald-500' : 'bg-blue-500'}`}
                            style={{ width: `${pct}%` }}
                          />
                        </div>
                        <span className="text-xs text-gray-500">{submitted}/{total}</span>
                      </div>
                    </td>
                    <td className="px-4 py-4 text-sm text-gray-500">
                      {c.currentStep === 'report' ? '—' : `${c.daysElapsed ?? 0}日`}
                    </td>
                    <td className="px-4 py-4">
                      <StatusBadge
                        daysElapsed={c.daysElapsed}
                        currentStep={c.currentStep}
                      />
                    </td>
                  </tr>
                );
              })
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
