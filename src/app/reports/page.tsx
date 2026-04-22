'use client';

import { useDemoState } from '@/hooks/useDemoState';
import { StepKey } from '@/lib/demo-types';

const STEP_ORDER: StepKey[] = ['request', 'collect', 'record', 'check', 'trial_balance', 'report'];

const STEP_LABELS: Record<StepKey, string> = {
  request: '依頼中',
  collect: '回収中',
  record: '記帳中',
  check: 'チェック中',
  trial_balance: '試算中',
  report: '完了',
};

const STEP_BAR_COLORS: Record<StepKey, string> = {
  request: 'bg-gray-400',
  collect: 'bg-yellow-400',
  record: 'bg-blue-400',
  check: 'bg-purple-400',
  trial_balance: 'bg-indigo-400',
  report: 'bg-emerald-400',
};

const ACTIVITY = [
  { time: '本日', desc: '株式会社グリーン — 4月分月次報告書を送付', type: 'done' },
  { time: '1日前', desc: '鈴木商店 — チェック作業を開始', type: 'info' },
  { time: '2日前', desc: 'みらい合同会社 — 給与台帳 受領', type: 'doc' },
  { time: '3日前', desc: '株式会社田中商事 — リマインドを送信', type: 'warning' },
  { time: '5日前', desc: '山田工業株式会社 — 期限超過アラート', type: 'error' },
  { time: '8日前', desc: '佐藤事務所 — 全書類受領・記帳開始', type: 'doc' },
];

const ACTIVITY_DOT: Record<string, string> = {
  done: 'bg-emerald-400',
  info: 'bg-gray-300',
  doc: 'bg-blue-400',
  warning: 'bg-yellow-400',
  error: 'bg-red-400',
};

export default function ReportsPage() {
  const { state } = useDemoState();
  const customers = state.customers;

  const totalCustomers = customers.length;
  const completedCount = customers.filter((c) => c.currentStep === 'report').length;
  const overdueCount = customers.filter(
    (c) => c.currentStep === 'request' && (c.daysElapsed ?? 0) >= 5
  ).length;
  const allDocs = customers.flatMap((c) => c.requiredDocuments);
  const submittedDocs = allDocs.filter((d) => d.isSubmitted).length;
  const submissionRate = Math.round((submittedDocs / allDocs.length) * 100);
  const totalRevenue = customers.reduce((sum, c) => sum + c.monthlyFee, 0);

  const statCards = [
    {
      label: '今月の完了件数',
      value: `${completedCount}件`,
      sub: `全${totalCustomers}社中`,
      valueColor: 'text-emerald-600',
      bg: 'border-emerald-100',
    },
    {
      label: '書類提出率',
      value: `${submissionRate}%`,
      sub: `${submittedDocs}/${allDocs.length}件`,
      valueColor: 'text-blue-600',
      bg: 'border-blue-100',
    },
    {
      label: '期限超過',
      value: `${overdueCount}件`,
      sub: '要フォローアップ',
      valueColor: 'text-red-600',
      bg: 'border-red-100',
    },
    {
      label: '今月の顧問料合計',
      value: `¥${totalRevenue.toLocaleString()}`,
      sub: `${totalCustomers}社`,
      valueColor: 'text-violet-600',
      bg: 'border-violet-100',
    },
  ];

  return (
    <div className="flex flex-col h-full overflow-hidden">
      {/* Header */}
      <div className="shrink-0 h-14 flex items-center px-6 bg-white border-b">
        <h1 className="font-semibold text-gray-800">レポート</h1>
        <span className="ml-2 text-sm text-gray-400">2026年4月</span>
      </div>

      <div className="flex-1 overflow-auto p-6 space-y-5">
        {/* KPI cards */}
        <div className="grid grid-cols-4 gap-4">
          {statCards.map(({ label, value, sub, valueColor, bg }) => (
            <div key={label} className={`bg-white rounded-xl border ${bg} shadow-sm p-5`}>
              <p className="text-xs text-gray-400 mb-1">{label}</p>
              <p className={`text-2xl font-bold tracking-tight ${valueColor}`}>{value}</p>
              <p className="text-xs text-gray-400 mt-1">{sub}</p>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-2 gap-4">
          {/* Step distribution */}
          <div className="bg-white rounded-xl border shadow-sm p-5">
            <h2 className="text-sm font-semibold text-gray-700 mb-4">ステップ別 顧客分布</h2>
            <div className="space-y-3">
              {STEP_ORDER.map((step) => {
                const count = customers.filter((c) => c.currentStep === step).length;
                const pct = (count / totalCustomers) * 100;
                return (
                  <div key={step}>
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-xs text-gray-600">{STEP_LABELS[step]}</span>
                      <span className="text-xs font-semibold text-gray-700">{count}社</span>
                    </div>
                    <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
                      <div
                        className={`h-full rounded-full transition-all ${STEP_BAR_COLORS[step]}`}
                        style={{ width: `${pct}%` }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Doc submission by customer */}
          <div className="bg-white rounded-xl border shadow-sm p-5">
            <h2 className="text-sm font-semibold text-gray-700 mb-4">顧客別 書類提出率</h2>
            <div className="space-y-3">
              {customers.map((c) => {
                const submitted = c.requiredDocuments.filter((d) => d.isSubmitted).length;
                const total = c.requiredDocuments.length;
                const pct = (submitted / total) * 100;
                return (
                  <div key={c.id}>
                    <div className="flex items-center justify-between mb-1">
                      <div className="flex items-center gap-1.5">
                        <span
                          className="w-2 h-2 rounded-full shrink-0"
                          style={{ backgroundColor: c.avatarColor }}
                        />
                        <span className="text-xs text-gray-600 truncate max-w-[120px]">
                          {c.name.replace(/株式会社|合同会社/g, '').trim()}
                        </span>
                      </div>
                      <span className="text-xs font-semibold text-gray-700">
                        {submitted}/{total}
                      </span>
                    </div>
                    <div className="h-1.5 bg-gray-100 rounded-full overflow-hidden">
                      <div
                        className={`h-full rounded-full transition-all ${
                          pct === 100 ? 'bg-emerald-400' : 'bg-blue-400'
                        }`}
                        style={{ width: `${pct}%` }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Recent activity */}
        <div className="bg-white rounded-xl border shadow-sm p-5">
          <h2 className="text-sm font-semibold text-gray-700 mb-4">最近のアクティビティ</h2>
          <div className="divide-y divide-gray-50">
            {ACTIVITY.map(({ time, desc, type }, i) => (
              <div key={i} className="flex items-start gap-3 py-2.5">
                <div
                  className={`w-2 h-2 rounded-full mt-1.5 shrink-0 ${ACTIVITY_DOT[type] ?? 'bg-gray-300'}`}
                />
                <div>
                  <p className="text-xs text-gray-400">{time}</p>
                  <p className="text-sm text-gray-700">{desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
