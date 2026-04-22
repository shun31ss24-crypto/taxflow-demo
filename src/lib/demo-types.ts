export type StepKey = 'request' | 'collect' | 'record' | 'check' | 'trial_balance' | 'report';
export type StepStatus = 'pending' | 'in_progress' | 'done' | 'overdue';
export type DocType = 'passbook' | 'invoice' | 'receipt' | 'payroll' | 'other';

export interface RequiredDocument {
  id: string;
  docType: DocType;
  docLabel: string;
  isSubmitted: boolean;
  submittedAt?: string;
}

export interface LineMessage {
  id: string;
  direction: 'inbound' | 'outbound';
  messageType: 'text' | 'image' | 'template';
  content: string;
  imageLabel?: string;
  isAutoReply: boolean;
  createdAt: string;
}

export interface Task {
  step: StepKey;
  status: StepStatus;
  dueDate?: string;
}

export interface Customer {
  id: string;
  name: string;
  companyNumber: string;
  monthlyFee: number;
  staffInCharge: string;
  avatarColor: string;
  currentStep: StepKey;
  daysElapsed?: number;
  tasks: Task[];
  requiredDocuments: RequiredDocument[];
  lineMessages: LineMessage[];
}

export interface DemoState {
  officeName: string;
  currentMonth: string;
  customers: Customer[];
  selectedCustomerId: string;
  lineViewCustomerId: string;
}
