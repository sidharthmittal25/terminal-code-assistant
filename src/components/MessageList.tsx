import React from 'react';
import { Box, Text } from 'ink';
import type { Message } from '../types/index.js';

interface MessageListProps {
  messages: Message[];
}

export const MessageList: React.FC<MessageListProps> = ({ messages }) => {
  if (messages.length === 0) {
    return (
      <Box flexDirection="column" justifyContent="center" alignItems="center" height="100%">
        <Text color="gray">No messages yet. Start a conversation!</Text>
      </Box>
    );
  }

  return (
    <Box flexDirection="column" flexGrow={1} padding={1}>
      {messages.map((msg, idx) => {
        const isUser = msg.role === 'user';
        const roleColor = isUser ? 'blue' : 'magenta';
        const timestamp = msg.timestamp.toLocaleTimeString();

        return (
          <Box key={idx} flexDirection="column" marginY={1}>
            <Box flexDirection="row">
              <Text color={roleColor} bold>
                {isUser ? 'You' : 'Agent'}
              </Text>
              <Text color="gray" dimColor marginLeft={2}>
                {timestamp}
              </Text>
            </Box>
            <Box paddingLeft={2}>
              <Text>{msg.content}</Text>
            </Box>
          </Box>
        );
      })}
    </Box>
  );
};

