'use client';

import { LineMockUI } from './LineMockUI';
import { DashboardUI } from './DashboardUI';

export function DemoContainer() {
  return (
    <div className="flex flex-1 flex-col lg:flex-row gap-4 p-4 min-h-0 overflow-hidden">
      {/* Left pane: LINE UI — mobile 固定高, desktop flex stretch */}
      <div className="w-full lg:w-[40%] h-[600px] lg:h-full shrink-0">
        <LineMockUI />
      </div>

      {/* Right pane: Dashboard — flex-1 で残り幅を占有 */}
      <div className="flex-1 min-h-0 lg:overflow-hidden">
        <DashboardUI />
      </div>
    </div>
  );
}
