'use client';

import { ChevronDown } from 'lucide-react';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { useDemoState } from '@/hooks/useDemoState';

export function CustomerSelector() {
  const { state, setLineViewCustomer } = useDemoState();
  const current = state.customers.find((c) => c.id === state.lineViewCustomerId);

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <button className="flex items-center gap-1 font-semibold text-white text-sm focus:outline-none">
          {current ? `${current.name}` : '顧客を選択'}
          <ChevronDown size={14} />
        </button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="center" className="w-56">
        {state.customers.map((c) => (
          <DropdownMenuItem
            key={c.id}
            onClick={() => setLineViewCustomer(c.id)}
            className="cursor-pointer"
          >
            <span
              className="mr-2 inline-block h-2.5 w-2.5 rounded-full"
              style={{ backgroundColor: c.avatarColor }}
            />
            {c.name}
          </DropdownMenuItem>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
