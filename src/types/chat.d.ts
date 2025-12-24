export interface Message {
  id?: string;
  role: 'user' | 'assistant';
  content: string;
  createdAt?: number;
}

export interface Session {
  id: string;
  title: string;
  lastMessage: string;
  updatedAt: number;
}
