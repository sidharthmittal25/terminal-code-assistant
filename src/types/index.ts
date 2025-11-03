export interface Message {
  role: 'user' | 'assistant';
  content: string;
  timestamp: Date;
}

export interface CodeGenerationParams {
  prompt: string;
  language?: string;
  context?: string;
}

export interface WatsonxConfig {
  apikey: string;
  url: string;
  projectId?: string;
  authType: 'iam' | 'basic';
}

export interface AgentState {
  messages: Message[];
  isLoading: boolean;
  status: 'ready' | 'thinking' | 'error';
}

