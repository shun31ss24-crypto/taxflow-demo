'use client';

import {
  Upload,
  BarChart2,
  MessageCircle,
  ClipboardList,
  Phone,
  HelpCircle,
} from 'lucide-react';
import { toast } from 'sonner';

interface Props {
  onSubmitDoc: () => void;
  onCheckDocs: () => void;
}

const BUTTONS = [
  { icon: Upload, label: '資料送信', key: 'submit' },
  { icon: BarChart2, label: '進捗確認', key: 'progress' },
  { icon: MessageCircle, label: '相談', key: 'consult' },
  { icon: ClipboardList, label: '提出物', key: 'docs' },
  { icon: Phone, label: '連絡先', key: 'contact' },
  { icon: HelpCircle, label: 'ヘルプ', key: 'help' },
];

export function LineRichMenu({ onSubmitDoc, onCheckDocs }: Props) {
  function handleClick(key: string) {
    if (key === 'submit') {
      onSubmitDoc();
      return;
    }
    if (key === 'docs') {
      onCheckDocs();
      return;
    }
    toast.info('この機能は開発中です');
  }

  return (
    <div
      className="grid grid-cols-3 border-t"
      style={{ backgroundColor: '#f5f5f5', height: '120px' }}
    >
      {BUTTONS.map(({ icon: Icon, label, key }) => (
        <button
          key={key}
          onClick={() => handleClick(key)}
          className="flex flex-col items-center justify-center gap-1 border-r border-b last:border-r-0 transition-colors hover:bg-black/5 active:bg-black/10"
          style={{ borderColor: '#e0e0e0' }}
        >
          <Icon size={22} className="text-gray-600" />
          <span className="text-[11px] text-gray-700 font-medium">{label}</span>
        </button>
      ))}
    </div>
  );
}
