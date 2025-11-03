import React from 'react';
import { Box, Text } from 'ink';

interface LayoutProps {
  children: React.ReactNode;
  title?: string;
}

export const Layout: React.FC<LayoutProps> = ({ children, title }) => {
  return (
    <Box flexDirection="column" height="100%" width="100%">
      {title && (
        <Box padding={1} borderStyle="double" borderTop={false} borderLeft={false} borderRight={false}>
          <Text color="cyan" bold>
            {title}
          </Text>
        </Box>
      )}
      {children}
    </Box>
  );
};

