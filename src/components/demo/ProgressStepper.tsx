import { StepKey } from '@/lib/demo-types';

const STEPS: { key: StepKey; label: string }[] = [
  { key: 'request', label: '依頼' },
  { key: 'collect', label: '回収' },
  { key: 'record', label: '記帳' },
  { key: 'check', label: 'チェック' },
  { key: 'trial_balance', label: '試算表' },
  { key: 'report', label: '完了' },
];

const STEP_ORDER: StepKey[] = ['request', 'collect', 'record', 'check', 'trial_balance', 'report'];

interface Props {
  currentStep: StepKey;
}

export function ProgressStepper({ currentStep }: Props) {
  const currentIndex = STEP_ORDER.indexOf(currentStep);

  return (
    <div className="w-full">
      {/* Circles + connecting lines */}
      <div className="flex items-center">
        {STEPS.map(({ key }, i) => {
          const isDone = i < currentIndex;
          const isCurrent = i === currentIndex;
          const isLast = i === STEPS.length - 1;

          const circleClass = isDone
            ? 'bg-emerald-500 border-emerald-500 text-white'
            : isCurrent
            ? 'bg-blue-600 border-blue-600 text-white'
            : 'bg-white border-gray-300 text-gray-400';

          return (
            <div key={key} className="flex items-center flex-1 last:flex-none">
              <div
                className={`h-6 w-6 shrink-0 rounded-full border-2 flex items-center justify-center text-[10px] font-bold ${circleClass}`}
              >
                {isDone ? '✓' : i + 1}
              </div>
              {!isLast && (
                <div
                  className={`h-0.5 flex-1 ${isDone ? 'bg-emerald-400' : 'bg-gray-200'}`}
                />
              )}
            </div>
          );
        })}
      </div>
      {/* Labels */}
      <div className="flex mt-1">
        {STEPS.map(({ key, label }, i) => {
          const isDone = i < currentIndex;
          const isCurrent = i === currentIndex;
          const isLast = i === STEPS.length - 1;
          return (
            <div
              key={key}
              className={`flex-1 last:flex-none text-center ${isLast ? '' : ''}`}
            >
              <span
                className={`text-[9px] font-medium whitespace-nowrap ${
                  isCurrent ? 'text-blue-600' : isDone ? 'text-emerald-600' : 'text-gray-400'
                }`}
              >
                {label}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}
