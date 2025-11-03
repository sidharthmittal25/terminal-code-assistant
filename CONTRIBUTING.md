# Contributing to Terminal Code Agent

Thank you for your interest in contributing!

## Development Setup

1. **Install Bun** (if not already installed):
   ```bash
   curl -fsSL https://bun.sh/install | bash
   ```

2. **Clone and Install**:
   ```bash
   bun install
   ```

3. **Configure Environment**:
   ```bash
   cp .env.example .env
   # Edit .env with your IBM Cloud credentials
   ```

4. **Development**:
   ```bash
   bun run dev
   ```

## Project Structure

```
terminal-code-agent/
├── src/
│   ├── components/     # React Ink UI components
│   ├── services/       # watsonx.ai integration
│   ├── types/          # TypeScript type definitions
│   ├── utils/          # Helper functions
│   ├── App.tsx         # Main application component
│   └── index.tsx       # Entry point
├── dist/               # Build output
├── package.json
├── tsconfig.json
└── README.md
```

## Architecture

- **React + Ink**: Terminal UI rendering
- **Yoga**: Layout system (built into Ink)
- **TypeScript**: Type-safe development
- **IBM watsonx.ai**: AI-powered code generation

## Making Changes

1. Create a feature branch
2. Make your changes
3. Test with `bun run dev`
4. Submit a pull request

## Code Style

- Use TypeScript strict mode
- Follow React best practices
- Keep components focused and composable
- Add JSDoc comments for public APIs

