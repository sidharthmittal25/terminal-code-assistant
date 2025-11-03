import type { Message } from '../types/index.js';

export interface ParsedCommand {
  type: 'code' | 'explain' | 'refactor' | 'help' | 'unknown';
  content: string;
  args?: string[];
}

export const parseCommand = (input: string): ParsedCommand => {
  const trimmed = input.trim();
  
  if (trimmed.startsWith('/')) {
    const [command, ...args] = trimmed.slice(1).split(' ');
    
    switch (command.toLowerCase()) {
      case 'explain':
        return {
          type: 'explain',
          content: args.join(' '),
          args,
        };
      
      case 'refactor':
        return {
          type: 'refactor',
          content: args.join(' '),
          args,
        };
      
      case 'help':
        return {
          type: 'help',
          content: '',
        };
      
      default:
        return {
          type: 'unknown',
          content: trimmed,
        };
    }
  }
  
  return {
    type: 'code',
    content: trimmed,
  };
};

export const formatHelpMessage = (): Message => {
  return {
    role: 'assistant',
    content: `Available commands:
• Just type your question or request (e.g., "Write a Python function to sort a list")
• /explain <code> - Explain what code does
• /refactor <code> - Get refactoring suggestions
• /help - Show this help message

Examples:
  "Create a REST API endpoint in Node.js"
  "How do I implement a binary search?"
  "/explain function fibonacci(n) { return n <= 1 ? n : fibonacci(n-1) + fibonacci(n-2); }"`,
    timestamp: new Date(),
  };
};

