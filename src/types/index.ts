export type Role = 'user' | 'assistant' | 'system';

export interface ChatMessage {
  id: string;
  role: Role;
  content: string;
  createdAt: number;
}

export interface AppConfig {
  apiBaseUrl: string;
  apiToken: string;
  modelId: string;
}

export const DEFAULT_CONFIG: AppConfig = {
  apiBaseUrl: 'https://api.openclaw.ai/v1',
  apiToken: '',
  modelId: 'openclaw-default',
};
