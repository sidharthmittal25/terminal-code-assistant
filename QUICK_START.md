# Quick Start Guide

## Prerequisites

1. **Install Bun**: 
   ```bash
   curl -fsSL https://bun.sh/install | bash
   ```

2. **Get IBM Cloud Credentials**:
   - Sign up at [IBM Cloud](https://cloud.ibm.com)
   - Create a watsonx.ai service instance
   - Get your API key and service URL

## Installation

```bash
# Install dependencies
bun install

# Configure environment
cp .env.example .env
# Edit .env with your IBM Cloud credentials
```

## Running the Agent

```bash
# Development mode
bun run dev

# Build and run production
bun run build
bun run start
```

## Using the Agent

1. **Ask coding questions** directly:
   - "Write a Python function to sort a list"
   - "How do I implement a binary search in JavaScript?"

2. **Use commands**:
   - `/help` - Show all commands
   - `/explain <code>` - Explain code functionality
   - `/refactor <code>` - Get code improvement suggestions

3. **Exit**: Press `Ctrl+C`

## Example Session

```
> Write a recursive Fibonacci function in Python

def fibonacci(n):
    if n <= 1:
        return n
    return fibonacci(n-1) + fibonacci(n-2)
```

## Troubleshooting

**"Cannot find module" errors**:
- Run `bun install` to install dependencies

**Watsonx AI errors**:
- Check your `.env` file has correct credentials
- Verify your IBM Cloud API key is valid
- Ensure you have watsonx.ai access enabled

**Terminal display issues**:
- Make sure your terminal supports UTF-8
- Try resizing the terminal window

