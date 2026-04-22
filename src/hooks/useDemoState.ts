'use client';

import { createContext, useContext, useReducer, useCallback, useRef } from 'react';
import { DemoState, DocType, Customer } from '@/lib/demo-types';
import { INITIAL_DEMO_STATE } from '@/lib/demo-data';

// ---- Types ----

interface DemoContextValue {
  state: DemoState;
  setLineViewCustomer: (customerId: string) => void;
  setSelectedCustomer: (customerId: string) => void;
  submitDocument: (customerId: string, docType: DocType) => void;
  sendReminder: (customerId: string) => void;
  reset: () => void;
}

type Action =
  | { type: 'SET_LINE_VIEW_CUSTOMER'; customerId: string }
  | { type: 'SET_SELECTED_CUSTOMER'; customerId: string }
  | { type: 'SUBMIT_DOC'; customerId: string; docType: DocType; submittedAt: string; inboundMsgId: string; docLabel: string }
  | { type: 'ADD_AUTO_REPLY'; customerId: string; content: string; msgId: string; advanceStep: boolean }
  | { type: 'ADD_REMINDER'; customerId: string; content: string; msgId: string }
  | { type: 'RESET' };

// ---- Reducer ----

function reducer(state: DemoState, action: Action): DemoState {
  switch (action.type) {
    case 'SET_LINE_VIEW_CUSTOMER':
      return { ...state, lineViewCustomerId: action.customerId };

    case 'SET_SELECTED_CUSTOMER':
      return { ...state, selectedCustomerId: action.customerId };

    case 'SUBMIT_DOC':
      return {
        ...state,
        customers: state.customers.map((c) => {
          if (c.id !== action.customerId) return c;
          return {
            ...c,
            requiredDocuments: c.requiredDocuments.map((d) =>
              d.docType === action.docType
                ? { ...d, isSubmitted: true, submittedAt: action.submittedAt }
                : d
            ),
            lineMessages: [
              ...c.lineMessages,
              {
                id: action.inboundMsgId,
                direction: 'inbound' as const,
                messageType: 'image' as const,
                content: '',
                imageLabel: action.docLabel,
                isAutoReply: false,
                createdAt: action.submittedAt,
              },
            ],
          };
        }),
      };

    case 'ADD_AUTO_REPLY': {
      return {
        ...state,
        customers: state.customers.map((c) => {
          if (c.id !== action.customerId) return c;
          const updated: Customer = {
            ...c,
            lineMessages: [
              ...c.lineMessages,
              {
                id: action.msgId,
                direction: 'outbound' as const,
                messageType: 'text' as const,
                content: action.content,
                isAutoReply: true,
                createdAt: new Date().toISOString(),
              },
            ],
          };
          if (action.advanceStep && c.currentStep === 'collect') {
            return {
              ...updated,
              currentStep: 'record' as const,
              daysElapsed: 0,
              tasks: updated.tasks.map((t) =>
                t.step === 'collect' ? { ...t, status: 'done' as const } :
                t.step === 'record' ? { ...t, status: 'in_progress' as const } : t
              ),
            };
          }
          return updated;
        }),
      };
    }

    case 'ADD_REMINDER':
      return {
        ...state,
        customers: state.customers.map((c) =>
          c.id !== action.customerId
            ? c
            : {
                ...c,
                lineMessages: [
                  ...c.lineMessages,
                  {
                    id: action.msgId,
                    direction: 'outbound' as const,
                    messageType: 'text' as const,
                    content: action.content,
                    isAutoReply: false,
                    createdAt: new Date().toISOString(),
                  },
                ],
              }
        ),
      };

    case 'RESET':
      return INITIAL_DEMO_STATE;

    default:
      return state;
  }
}

// ---- Helpers ----

const DOC_LABELS: Record<DocType, string> = {
  passbook: '通帳コピー',
  invoice: '請求書',
  receipt: '領収書',
  payroll: '給与台帳',
  other: 'その他（雑費関連）',
};

function buildAutoReplyContent(customer: Customer, submittedDocType: DocType): string {
  const submittedLabel = DOC_LABELS[submittedDocType];
  const remaining = customer.requiredDocuments.filter(
    (d) => d.docType !== submittedDocType && !d.isSubmitted
  );

  if (remaining.length === 0) {
    return `✅ 「${submittedLabel}」を受領しました。\n\n全ての資料が揃いました！ありがとうございます。\nこれより処理を進めます。`;
  }
  const lines = remaining.map((d) => `⬜ ${d.docLabel}`).join('\n');
  return `✅ 「${submittedLabel}」を受領しました。\n\n残り提出物：\n${lines}\n\n締切：4月10日`;
}

function buildReminderContent(customer: Customer): string {
  const remaining = customer.requiredDocuments.filter((d) => !d.isSubmitted);
  const shortName = customer.name.replace(/株式会社|合同会社|有限会社/g, '').trim();

  if (remaining.length === 0) {
    return `${shortName}様、今月の資料は全て受領済です。ありがとうございます。`;
  }
  const lines = remaining.map((d) => `⬜ ${d.docLabel}`).join('\n');
  return `${shortName}様、今月の資料提出をお願いします。\n\nまだ届いていない資料：\n${lines}\n\n締切：4月10日\nご不明な点があればご連絡ください。`;
}

// ---- Context ----

export const DemoContext = createContext<DemoContextValue | null>(null);

export function useDemoState(): DemoContextValue {
  const ctx = useContext(DemoContext);
  if (!ctx) throw new Error('useDemoState must be used within DemoProvider');
  return ctx;
}

// ---- Provider hook ----

export function useDemoReducer(): DemoContextValue {
  const [state, dispatch] = useReducer(reducer, INITIAL_DEMO_STATE);
  // Keep a ref to the latest state so setTimeout callbacks can read it
  const stateRef = useRef(state);
  stateRef.current = state;

  const setLineViewCustomer = useCallback((customerId: string) => {
    dispatch({ type: 'SET_LINE_VIEW_CUSTOMER', customerId });
  }, []);

  const setSelectedCustomer = useCallback((customerId: string) => {
    dispatch({ type: 'SET_SELECTED_CUSTOMER', customerId });
  }, []);

  const submitDocument = useCallback((customerId: string, docType: DocType) => {
    const now = new Date().toISOString();
    const inboundMsgId = `msg-in-${Date.now()}`;
    const replyMsgId = `msg-out-${Date.now() + 1}`;
    const docLabel = DOC_LABELS[docType];

    dispatch({ type: 'SUBMIT_DOC', customerId, docType, submittedAt: now, inboundMsgId, docLabel });

    setTimeout(() => {
      const customer = stateRef.current.customers.find((c) => c.id === customerId);
      if (!customer) return;

      const content = buildAutoReplyContent(customer, docType);

      // After submission: count how many will be submitted (including this one)
      const submittedCount = customer.requiredDocuments.filter(
        (d) => d.isSubmitted || d.docType === docType
      ).length;
      const total = customer.requiredDocuments.length;
      const advanceStep = submittedCount >= 4 && total === 5 && customer.currentStep === 'collect';

      dispatch({ type: 'ADD_AUTO_REPLY', customerId, content, msgId: replyMsgId, advanceStep });
    }, 800);
  }, []);

  const sendReminder = useCallback((customerId: string) => {
    const customer = stateRef.current.customers.find((c) => c.id === customerId);
    if (!customer) return;
    const content = buildReminderContent(customer);
    const msgId = `msg-reminder-${Date.now()}`;
    dispatch({ type: 'ADD_REMINDER', customerId, content, msgId });
  }, []);

  const reset = useCallback(() => {
    dispatch({ type: 'RESET' });
  }, []);

  return { state, setLineViewCustomer, setSelectedCustomer, submitDocument, sendReminder, reset };
}
