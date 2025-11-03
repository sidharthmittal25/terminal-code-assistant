import React, { useState, useCallback } from 'react';
import { Box, Text, useInput } from 'ink';

interface CommandInputProps {
  onSubmit: (input: string) => void;
  placeholder?: string;
  isDisabled?: boolean;
}

export const CommandInput: React.FC<CommandInputProps> = ({
  onSubmit,
  placeholder = 'Type your command...',
  isDisabled = false,
}) => {
  const [input, setInput] = useState('');

  const handleSubmit = useCallback(() => {
    if (input.trim() && !isDisabled) {
      onSubmit(input);
      setInput('');
    }
  }, [input, onSubmit, isDisabled]);

  useInput((input_, key) => {
    if (key.return) {
      handleSubmit();
    } else if (key.backspace || key.delete) {
      setInput(prev => prev.slice(0, -1));
    } else if (!key.ctrl && !key.meta && !key.escape) {
      setInput(prev => prev + input_);
    }
  });

  return (
    <Box flexDirection="row" padding={1}>
      <Text color="green">〉</Text>
      {input ? (
        <Text color={isDisabled ? 'gray' : 'white'}>{input}</Text>
      ) : (
        <>
          <Text color="gray">{placeholder}</Text>
          {!isDisabled && <Text color="gray">│</Text>}
        </>
      )}
    </Box>
  );
};

