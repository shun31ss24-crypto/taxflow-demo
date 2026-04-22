'use client';

import { Building2 } from 'lucide-react';
import { Customer } from '@/lib/demo-types';
import { StatusBadge } from '@/components/shared/StatusBadge';
import { useDemoState } from '@/hooks/useDemoState';

interface Props {
  customer: Customer;
}

export function CustomerCard({ customer }: Props) {
  const { state, setSelectedCustomer } = useDemoState();
  const isSelected = state.selectedCustomerId === customer.id;

  const submitted = customer.requiredDocuments.filter((d) => d.isSubmitted).length;
  const total = customer.requiredDocuments.length;
  const pct = Math.round((submitted / total) * 100);
  const isLow = submitted <= Math.floor(total / 2);

  return (
    <button
      onClick={() => setSelectedCustomer(customer.id)}
      className={`w-full text-left rounded-md border p-3 cursor-pointer transition-shadow bg-white flex flex-col gap-2 relative overflow-hidden ${
        isSelected ? 'shadow-md ring-2 ring-blue-400' : 'hover:shadow-md'
      }`}
    >
      {/* Left color accent bar */}
      <div
        className="absolute left-0 top-0 bottom-0 w-1 rounded-l-md"
        style={{ backgroundColor: customer.avatarColor }}
      />
      <div className="pl-2">
        <div className="flex items-start gap-1.5">
          <Building2 size={13} className="text-gray-400 mt-0.5 shrink-0" />
          <span className="text-sm font-semibold text-gray-800 leading-tight">
            {customer.name}
          </span>
        </div>
        <p className="text-xs text-gray-400 mt-0.5">担当: {customer.staffInCharge}</p>
      </div>

      {/* Progress bar */}
      <div className="pl-2">
        <div className="h-1.5 w-full rounded-full bg-gray-100 overflow-hidden">
          <div
            className="h-full rounded-full transition-all"
            style={{
              width: `${pct}%`,
              backgroundColor: pct === 100 ? '#10b981' : customer.avatarColor,
            }}
          />
        </div>
        <div className="mt-1 flex items-center justify-between">
          <span className={`text-xs font-medium ${isLow ? 'text-red-500' : 'text-gray-500'}`}>
            提出物 {submitted}/{total}
          </span>
          <StatusBadge daysElapsed={customer.daysElapsed} currentStep={customer.currentStep} />
        </div>
      </div>
    </button>
  );
}
