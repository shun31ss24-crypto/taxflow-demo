'use client';

import { format } from 'date-fns';
import { Building2, Bell, MessageSquare } from 'lucide-react';
import { toast } from 'sonner';
import { useDemoState } from '@/hooks/useDemoState';
import { ProgressStepper } from './ProgressStepper';

export function CustomerDetail() {
  const { state, sendReminder } = useDemoState();
  const customer = state.customers.find((c) => c.id === state.selectedCustomerId);

  if (!customer) {
    return (
      <div className="rounded-lg border bg-white shadow-sm p-6 text-center text-sm text-gray-400">
        カンバンから顧客カードをクリックすると詳細が表示されます
      </div>
    );
  }

  const recentMessages = [...customer.lineMessages].slice(-3).reverse();

  function handleReminder() {
    sendReminder(customer!.id);
    toast.success('リマインドを送信しました');
  }

  return (
    <div className="rounded-lg border bg-white shadow-sm overflow-hidden">
      {/* Header */}
      <div className="flex items-center justify-between px-4 py-3 border-b bg-slate-50">
        <div className="flex items-center gap-2">
          <div
            className="h-3 w-3 rounded-full"
            style={{ backgroundColor: customer.avatarColor }}
          />
          <span className="font-semibold text-gray-800 text-sm">{customer.name}</span>
        </div>
        <div className="flex items-center gap-2 text-xs text-gray-500">
          <span>担当: {customer.staffInCharge}</span>
          <span>·</span>
          <span>¥{customer.monthlyFee.toLocaleString()}/月</span>
        </div>
      </div>

      <div className="p-4 flex flex-col gap-5">
        {/* Progress stepper */}
        <div>
          <p className="text-xs font-semibold text-gray-500 mb-3 flex items-center gap-1">
            <span>📊</span> 今月の進捗
          </p>
          <ProgressStepper currentStep={customer.currentStep} />
        </div>

        {/* Document checklist */}
        <div>
          <p className="text-xs font-semibold text-gray-500 mb-2 flex items-center gap-1">
            <span>📎</span> 提出物チェックリスト
          </p>
          <div className="flex flex-col gap-1.5">
            {customer.requiredDocuments.map((doc) => (
              <div key={doc.id} className="flex items-center justify-between text-sm">
                <div className="flex items-center gap-2">
                  <span>{doc.isSubmitted ? '✅' : '⬜'}</span>
                  <span className={doc.isSubmitted ? 'text-gray-700' : 'text-gray-400'}>
                    {doc.docLabel}
                  </span>
                </div>
                {doc.isSubmitted && doc.submittedAt && (
                  <span className="text-xs text-gray-400">
                    {format(new Date(doc.submittedAt), 'M/d')} 受領
                  </span>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Recent LINE messages */}
        <div>
          <p className="text-xs font-semibold text-gray-500 mb-2 flex items-center gap-1">
            <MessageSquare size={12} /> 直近のLINEやりとり
          </p>
          <div className="rounded-lg border bg-slate-50 divide-y text-xs">
            {recentMessages.length === 0 && (
              <p className="px-3 py-2 text-gray-400">メッセージなし</p>
            )}
            {recentMessages.map((msg) => (
              <div key={msg.id} className="flex items-start gap-2 px-3 py-2">
                <span className="text-gray-400 shrink-0">
                  {format(new Date(msg.createdAt), 'M/d HH:mm')}
                </span>
                <span className={msg.direction === 'inbound' ? 'text-blue-600' : 'text-gray-500'}>
                  {msg.direction === 'inbound' ? '顧客' : 'bot'}:
                </span>
                <span className="text-gray-700 line-clamp-1">
                  {msg.messageType === 'image'
                    ? `[${msg.imageLabel}]`
                    : msg.content.split('\n')[0]}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Reminder button */}
        <button
          onClick={handleReminder}
          className="flex items-center justify-center gap-2 w-full rounded-lg border border-blue-300 bg-blue-50 py-2.5 text-sm font-medium text-blue-700 hover:bg-blue-100 transition-colors"
        >
          <Bell size={15} />
          📱 リマインド送信
        </button>
      </div>
    </div>
  );
}
