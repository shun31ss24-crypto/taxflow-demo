'use client';

import { FileText } from 'lucide-react';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { useDemoState } from '@/hooks/useDemoState';
import { DocType } from '@/lib/demo-types';

interface Props {
  open: boolean;
  onClose: () => void;
}

const DOC_OPTIONS: { docType: DocType; label: string }[] = [
  { docType: 'passbook', label: '通帳コピー' },
  { docType: 'invoice', label: '請求書' },
  { docType: 'receipt', label: '領収書' },
  { docType: 'payroll', label: '給与台帳' },
  { docType: 'other', label: 'その他（雑費関連）' },
];

export function SubmitDocModal({ open, onClose }: Props) {
  const { state, submitDocument } = useDemoState();
  const customer = state.customers.find((c) => c.id === state.lineViewCustomerId);

  function handleSelect(docType: DocType) {
    if (!customer) return;
    submitDocument(customer.id, docType);
    onClose();
  }

  return (
    <Dialog open={open} onOpenChange={(v) => !v && onClose()}>
      <DialogContent className="max-w-sm">
        <DialogHeader>
          <DialogTitle>何の資料を送りますか？</DialogTitle>
        </DialogHeader>
        <div className="mt-2 flex flex-col gap-1">
          {DOC_OPTIONS.map(({ docType, label }) => {
            const doc = customer?.requiredDocuments.find((d) => d.docType === docType);
            const submitted = doc?.isSubmitted ?? false;
            return (
              <button
                key={docType}
                onClick={() => !submitted && handleSelect(docType)}
                disabled={submitted}
                className={`flex items-center gap-3 rounded-lg border px-4 py-3 text-left text-sm transition-colors ${
                  submitted
                    ? 'border-gray-100 bg-gray-50 text-gray-400 cursor-not-allowed'
                    : 'border-gray-200 bg-white hover:bg-blue-50 hover:border-blue-300 cursor-pointer'
                }`}
              >
                <FileText size={18} className={submitted ? 'text-gray-300' : 'text-blue-500'} />
                <span>{label}</span>
                {submitted && (
                  <span className="ml-auto text-xs text-green-500 font-medium">✅ 提出済</span>
                )}
              </button>
            );
          })}
        </div>
        <button
          onClick={onClose}
          className="mt-2 w-full rounded-lg border border-gray-200 py-2.5 text-sm text-gray-500 hover:bg-gray-50 transition-colors"
        >
          キャンセル
        </button>
      </DialogContent>
    </Dialog>
  );
}
