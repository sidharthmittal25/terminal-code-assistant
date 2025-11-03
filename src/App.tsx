import React, { useState } from 'react';
import { Box, Text } from 'ink';
import { Layout } from './components/Layout.js';
import { CommandInput } from './components/CommandInput.js';
import { MessageList } from './components/MessageList.js';
import { watsonxService } from './services/watsonx.js';
import { parseCommand, formatHelpMessage } from './utils/commandParser.js';
import type { Message } from './types/index.js';

export const App: React.FC = () => {
  const [messages, setMessages] = useState<Message[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [status, setStatus] = useState<'ready' | 'thinking' | 'error'>('ready');

  const handleSubmit = async (query: string) => {
    if (!query.trim()) return;

    const userMessage: Message = {
      role: 'user',
      content: query,
      timestamp: new Date(),
    };

    setMessages((prev: Message[]) => [...prev, userMessage]);
    setIsLoading(true);
    setStatus('thinking');

    try {
      const parsedCommand = parseCommand(query);
      
      let response: string;
      
      if (parsedCommand.type === 'help') {
        const helpMessage = formatHelpMessage();
        setMessages((prev: Message[]) => [...prev, helpMessage]);
        setStatus('ready');
        setIsLoading(false);
        return;
      }
      
      switch (parsedCommand.type) {
        case 'explain':
          response = await watsonxService.explainCode(parsedCommand.content);
          break;
        case 'refactor':
          response = await watsonxService.refactorCode(parsedCommand.content, '');
          break;
        case 'code':
        default:
          response = await watsonxService.generateCode(parsedCommand.content);
          break;
      }

      const assistantMessage: Message = {
        role: 'assistant',
        content: response,
        timestamp: new Date(),
      };

      setMessages((prev: Message[]) => [...prev, assistantMessage]);
      setStatus('ready');
    } catch (error) {
      const errorMessage: Message = {
        role: 'assistant',
        content: `Error: ${error instanceof Error ? error.message : 'Unknown error'}`,
        timestamp: new Date(),
      };
      setMessages((prev: Message[]) => [...prev, errorMessage]);
      setStatus('error');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Layout title="Terminal Code Agent • Powered by watsonx.ai">
      <Box flexDirection="column" flexGrow={1}>
        <MessageList messages={messages} />
        {isLoading && (
          <Box padding={1}>
            <Text color="yellow">Thinking...</Text>
          </Box>
        )}
      </Box>

      <Box borderStyle="single" borderTop>
        <CommandInput onSubmit={handleSubmit} isDisabled={isLoading} />
      </Box>

      <Box paddingX={1} paddingY={0.5}>
        <Text color="gray" dimColor>
          Status: {status} • Press Ctrl+C to exit
        </Text>
      </Box>
    </Layout>
  );
};

