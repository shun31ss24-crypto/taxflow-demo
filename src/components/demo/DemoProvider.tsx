'use client';

import { DemoContext, useDemoReducer } from '@/hooks/useDemoState';

export function DemoProvider({ children }: { children: React.ReactNode }) {
  const value = useDemoReducer();
  return <DemoContext.Provider value={value}>{children}</DemoContext.Provider>;
}
