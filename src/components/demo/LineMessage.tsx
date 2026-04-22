'use client';

import { format } from 'date-fns';
import { FileText } from 'lucide-react';
import { LineMessage as LineMessageType } from '@/lib/demo-types';

interface Props {
  message: LineMessageType;
  officeName: string;
}

export function LineMessage({ message, officeName }: Props) {
  const time = format(new Date(message.createdAt), 'HH:mm');
  const initial = officeName.charAt(0);

  if (message.direction === 'inbound') {
    return (
      <div className="flex flex-col items-end gap-0.5 px-3">
        {message.messageType === 'image' ? (
          <div
            className="flex items-center gap-2 rounded-xl rounded-br-sm px-3 py-2.5 text-sm text-gray-800 shadow-sm"
            style={{ backgroundColor: '#8BE053', maxWidth: '70%' }}
          >
            <FileText size={16} className="shrink-0" />
            <span className="font-medium">{message.imageLabel}</span>
          </div>
        ) : (
          <div
            className="rounded-xl rounded-br-sm px-3 py-2.5 text-sm text-gray-800 shadow-sm whitespace-pre-wrap"
            style={{ backgroundColor: '#8BE053', maxWidth: '70%' }}
          >
            {message.content}
          </div>
        )}
        <span className="text-[10px] text-white/70">{time}</span>
      </div>
    );
  }

  return (
    <div className="flex items-end gap-2 px-3">
      <div
        className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-xs font-bold text-white shadow-sm"
        style={{ backgroundColor: '#1e3a8a' }}
      >
        {initial}
      </div>
      <div className="flex flex-col gap-0.5" style={{ maxWidth: '70%' }}>
        <div className="rounded-xl rounded-bl-sm bg-white px-3 py-2.5 text-sm text-gray-800 shadow-sm whitespace-pre-wrap">
          {message.content}
        </div>
        <span className="text-[10px] text-white/70">{time}</span>
      </div>
    </div>
  );
}
