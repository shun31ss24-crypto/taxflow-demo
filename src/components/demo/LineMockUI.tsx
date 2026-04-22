'use client';

import { useEffect, useRef, useState } from 'react';
import { Settings } from 'lucide-react';
import { toast } from 'sonner';
import { useDemoState } from '@/hooks/useDemoState';
import { LineMessage } from './LineMessage';
import { CustomerSelector } from './CustomerSelector';
import { LineRichMenu } from './LineRichMenu';
import { SubmitDocModal } from './SubmitDocModal';

export function LineMockUI() {
  const { state } = useDemoState();
  const [submitOpen, setSubmitOpen] = useState(false);
  const [docsOpen, setDocsOpen] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  const customer = state.customers.find((c) => c.id === state.lineViewCustomerId);
  const messages = customer?.lineMessages ?? [];

  // Auto-scroll to bottom when messages change
  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages.length]);

  function handleCheckDocs() {
    if (!customer) return;
    const submitted = customer.requiredDocuments.filter((d) => d.isSubmitted).length;
    const total = customer.requiredDocuments.length;
    toast.info(`提出状況：${submitted}/${total} 件提出済`);
  }

  return (
    <div className="flex flex-col h-full rounded-lg border shadow-sm overflow-hidden">
      {/* LINE header */}
      <div
        className="flex items-center justify-between px-4 py-3 shrink-0"
        style={{ backgroundColor: '#00b900' }}
      >
        <CustomerSelector />
        <button
          onClick={() => toast.info('この機能は開発中です')}
          className="text-white/80 hover:text-white transition-colors"
        >
          <Settings size={18} />
        </button>
      </div>

      {/* Message area */}
      <div
        ref={scrollRef}
        className="flex-1 overflow-y-auto py-4 flex flex-col gap-3 min-h-0"
        style={{ backgroundColor: '#8ba4c9' }}
      >
        {messages.map((msg) => (
          <LineMessage
            key={msg.id}
            message={msg}
            officeName={state.officeName}
          />
        ))}
      </div>

      {/* Rich menu */}
      <LineRichMenu
        onSubmitDoc={() => setSubmitOpen(true)}
        onCheckDocs={handleCheckDocs}
      />

      {/* Modals */}
      <SubmitDocModal open={submitOpen} onClose={() => setSubmitOpen(false)} />
    </div>
  );
}
