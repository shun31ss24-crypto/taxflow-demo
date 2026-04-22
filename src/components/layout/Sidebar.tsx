'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  LayoutDashboard,
  Users,
  FileText,
  CalendarDays,
  BarChart3,
  RotateCcw,
} from 'lucide-react';
import { useDemoState } from '@/hooks/useDemoState';

const NAV_ITEMS = [
  { href: '/', label: 'デモ画面', icon: LayoutDashboard },
  { href: '/customers', label: '顧客管理', icon: Users },
  { href: '/documents', label: '書類管理', icon: FileText },
  { href: '/calendar', label: 'カレンダー', icon: CalendarDays },
  { href: '/reports', label: 'レポート', icon: BarChart3 },
];

export function Sidebar() {
  const pathname = usePathname();
  const { state, reset } = useDemoState();

  return (
    <aside className="w-52 shrink-0 flex flex-col h-full bg-[#1e3a8a] text-white">
      {/* Logo */}
      <div className="h-14 flex items-center gap-2 px-5 border-b border-white/10">
        <span className="font-bold text-lg tracking-tight">TaxFlow</span>
        <span className="text-[10px] bg-blue-500/50 text-blue-100 px-1.5 py-0.5 rounded font-medium">
          β
        </span>
      </div>

      {/* Office name */}
      <div className="px-5 py-3 text-xs text-blue-300 border-b border-white/10 truncate">
        {state.officeName}
      </div>

      {/* Nav */}
      <nav className="flex-1 py-3 px-3 space-y-0.5 overflow-y-auto">
        {NAV_ITEMS.map(({ href, label, icon: Icon }) => {
          const isActive = pathname === href;
          return (
            <Link
              key={href}
              href={href}
              className={`flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm transition-colors ${
                isActive
                  ? 'bg-white/15 text-white font-medium'
                  : 'text-blue-200 hover:bg-white/10 hover:text-white'
              }`}
            >
              <Icon size={16} className="shrink-0" />
              {label}
            </Link>
          );
        })}
      </nav>

      {/* Reset */}
      <div className="p-3 border-t border-white/10">
        <button
          onClick={reset}
          className="flex items-center gap-2 px-3 py-2 w-full text-xs text-blue-300 hover:text-white hover:bg-white/10 rounded-lg transition-colors"
        >
          <RotateCcw size={12} />
          デモをリセット
        </button>
      </div>
    </aside>
  );
}
