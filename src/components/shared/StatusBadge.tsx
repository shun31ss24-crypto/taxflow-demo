interface Props {
  daysElapsed?: number;
  currentStep: string;
}

export function StatusBadge({ daysElapsed, currentStep }: Props) {
  if (currentStep === 'report') {
    return (
      <span className="inline-flex items-center gap-1 text-xs font-medium text-emerald-600">
        🟢 完了
      </span>
    );
  }

  const days = daysElapsed ?? 0;

  if (days <= 1) {
    return (
      <span className="inline-flex items-center gap-1 text-xs font-medium text-emerald-600">
        🟢 順調
      </span>
    );
  }
  if (days <= 4) {
    return (
      <span className="inline-flex items-center gap-1 text-xs font-medium text-amber-600">
        🟡 {days}日経過
      </span>
    );
  }
  return (
    <span className="inline-flex items-center gap-1 text-xs font-medium text-red-600">
      🔴 {days}日超過
    </span>
  );
}
