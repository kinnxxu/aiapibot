export interface User {
  id: string;
  email: string;
  displayName: string;
  avatarUrl?: string;
  createdAt: number;
}

export interface Document {
  id: string;
  userId: string;
  fileName: string;
  fileType: 'pdf' | 'docx' | 'image' | 'invoice' | 'receipt';
  fileUrl: string;
  uploadedAt: number;
  processingStatus: 'uploaded' | 'processing' | 'analyzed' | 'failed';
  summary?: string;
  extractedMetadata?: Record<string, any>;
  size: number;
}

export interface ChatMessage {
  id: string;
  conversationId: string;
  role: 'user' | 'assistant';
  content: string;
  createdAt: number;
  provider?: string;
  model?: string;
  sourceDocs?: string[];
  status?: 'sent' | 'delivering' | 'error';
}

export interface Conversation {
  id: string;
  userId: string;
  title: string;
  updatedAt: number;
  documentIdsContext: string[]; // Docs this conversation has context over
}

export interface Bill {
  id: string;
  userId: string;
  documentId: string; // reference to Document
  invoiceNumber: string;
  vendor: string;
  totalAmount: number;
  subtotal: number;
  tax: number;
  issueDate: string;
  dueDate: string;
  paymentStatus: 'paid' | 'unpaid' | 'overdue';
  paymentTerms?: string;
}
