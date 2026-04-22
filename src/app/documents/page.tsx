'use client';

import { useState } from 'react';
import { FileCheck, FileX, FileText } from 'lucide-react';
import { useDemoState } from '@/hooks/useDemoState';
import { DocType } from '@/lib/demo-types';

const DOC_ICONS: Record<DocType, string> = {
  passbook: '🏦',
  invoice: '📄',
  receipt: '🧾',
  payroll: '💴',
  other: '📋',
};

type Filter = 'all' | 'pending' | 'submitted';

export default function DocumentsPage() {
  const { state } = useDemoState();
  const [filter, setFilter] = useState<Filter>('all');

  const allDocs = state.customers.flatMap((c) =>
    c.requiredDocuments.map((d) => ({ ...d, customer: c }))
  );

  const totalSubmitted = allDocs.filter((d) => d.isSubmitted).length;
  const totalPending = allDocs.filter((d) => !d.isSubmitted).length;

  const filteredDocs = allDocs.filter((d) => {
    if (filter === 'pending') return !d.isSubmitted;
    if (filter === 'submitted') return d.isSubmitted;
    return true;
  });

  const grouped = state.customers
    .map((c) => ({
      customer: c,
      docs: filteredDocs.filter((d) => d.customer.id === c.id),
    }))
    .filter((g) => g.docs.length > 0);

  return (
    <div className="flex flex-col h-full overflow-hidden">
      {/* Header */}
      <div className="shrink-0 h-14 flex items-center px-6 bg-white border-b">
        <h1 className="font-semibold text-gray-800">書類管理</h1>
      </div>

      {/* Stats + filter */}
      <div className="shrink-0 flex items-center justify-between px-6 py-3 bg-white border-b">
        <div className="flex items-center gap-5">
          <div className="flex items-center gap-1.5 text-sm">
            <FileCheck size={15} className="text-emerald-500" />
            <span className="text-gray-500">提出済</span>
            <span className="font-semibold text-gray-800">{totalSubmitted}件</span>
          </div>
          <div className="flex items-center gap-1.5 text-sm">
            <FileX size={15} className="text-red-400" />
            <span className="text-gray-500">未提出</span>
            <span className="font-semibold text-gray-800">{totalPending}件</span>
          </div>
          <div className="flex items-center gap-1.5 text-sm">
            <FileText size={15} className="text-gray-400" />
            <span className="text-gray-500">合計</span>
            <span className="font-semibold text-gray-800">{allDocs.length}件</span>
          </div>
        </div>
        <div className="flex gap-1.5">
          {(['all', 'pending', 'submitted'] as Filter[]).map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={`px-3 py-1 text-xs rounded-full font-medium transition-colors ${
                filter === f
                  ? 'bg-blue-600 text-white'
                  : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
              }`}
            >
              {f === 'all' ? '全て' : f === 'pending' ? '未提出のみ' : '提出済のみ'}
            </button>
          ))}
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 overflow-auto p-6 space-y-4">
        {grouped.length === 0 ? (
          <div className="flex items-center justify-center h-40 text-sm text-gray-400">
            該当する書類がありません
          </div>
        ) : (
          grouped.map(({ customer, docs }) => {
            const submitted = customer.requiredDocuments.filter((d) => d.isSubmitted).length;
            const total = customer.requiredDocuments.length;
            return (
              <div key={customer.id} className="bg-white rounded-xl border shadow-sm overflow-hidden">
                {/* Customer header */}
                <div className="flex items-center justify-between px-4 py-3 border-b bg-gray-50/80">
                  <div className="flex items-center gap-2.5">
                    <span
                      className="w-3 h-3 rounded-full shrink-0"
                      style={{ backgroundColor: customer.avatarColor }}
                    />
                    <span className="text-sm font-semibold text-gray-800">{customer.name}</span>
                    <span className="text-xs text-gray-400">担当: {customer.staffInCharge}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-24 h-1.5 bg-gray-200 rounded-full overflow-hidden">
                      <div
                        className={`h-full rounded-full ${submitted === total ? 'bg-emerald-400' : 'bg-blue-400'}`}
                        style={{ width: `${(submitted / total) * 100}%` }}
                      />
                    </div>
                    <span className="text-xs text-gray-500">{submitted}/{total}</span>
                  </div>
                </div>

                {/* Doc rows */}
                <div className="divide-y divide-gray-50">
                  {docs.map((doc) => (
                    <div key={doc.id} className="flex items-center justify-between px-4 py-3">
                      <div className="flex items-center gap-3">
                        <span className="text-lg">{DOC_ICONS[doc.docType]}</span>
                        <span
                          className={`text-sm ${
                            doc.isSubmitted ? 'text-gray-500' : 'text-gray-800 font-medium'
                          }`}
                        >
                          {doc.docLabel}
                        </span>
                      </div>
                      {doc.isSubmitted ? (
                        <div className="flex items-center gap-2">
                          <span className="text-xs text-gray-400">
                            {doc.submittedAt
                              ? new Date(doc.submittedAt).toLocaleDateString('ja-JP', {
                                  month: 'numeric',
                                  day: 'numeric',
                                })
                              : ''}
                          </span>
                          <span className="flex items-center gap-1 text-xs text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-full font-medium">
                            <FileCheck size={11} />
                            提出済
                          </span>
                        </div>
                      ) : (
                        <span className="flex items-center gap-1 text-xs text-red-500 bg-red-50 px-2 py-0.5 rounded-full font-medium">
                          <FileX size={11} />
                          未提出
                        </span>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
}
