# Terminal Code Agent

A terminal-based coding agent built with TypeScript, React (Ink), Yoga, and Bun, powered by IBM watsonx.ai.

## 🚀 Tech Stack

- **TypeScript**: Type-safe development
- **React with Ink**: Interactive command-line UI
- **Yoga**: Constraint-based layout system for responsive terminal UIs
- **Bun**: Fast runtime and build system
- **watsonx.ai**: AI capabilities for coding assistance

## 📋 Prerequisites

- Install [Bun](https://bun.sh): `curl -fsSL https://bun.sh/install | bash`
- IBM Cloud account with watsonx.ai access
- API credentials for watsonx.ai

## 🛠️ Installation

```bash
# Clone the repository
git clone <your-repo-url>
cd terminal-code-agent

# Install dependencies
bun install
```

## ⚙️ Setup

1. **Copy environment file**:
   ```bash
   cp .env.example .env
   ```

2. **Configure IBM Cloud credentials**:
   Edit `.env` with your credentials:
   ```bash
   WATSONX_AI_APIKEY=your_api_key_here
   WATSONX_AI_URL=https://us-south.ml.cloud.ibm.com
   WATSONX_AI_PROJECT_ID=your_project_id
   WATSONX_AI_VERSION=2024-05-31
   WATSONX_AI_MODEL_ID=ibm/granite-13b-chat-v2
   ```

   Or set environment variables:
   ```bash
   export WATSONX_AI_APIKEY=your_api_key
   export WATSONX_AI_URL=your_instance_url
   export WATSONX_AI_PROJECT_ID=your_project_id
   export WATSONX_AI_VERSION=2024-05-31
   ```

## 🎮 Usage

**Development mode**:
```bash
bun run dev
```

**Build for production**:
```bash
bun run build
bun run start
```

**Type checking**:
```bash
bun run type-check
```

## ✨ Features

- **Interactive terminal UI** with React Ink
- **AI-powered code generation** with watsonx.ai
- **Code explanation** using `/explain` command
- **Code refactoring** using `/refactor` command
- **Help system** with `/help` command
- **Flexible layout** that adapts to terminal sizes
- **TypeScript** for type safety
- **Fast development** with Bun

## 📖 Commands

- Just type your question (e.g., "Write a Python function to sort a list")
- `/explain <code>` - Explain what code does
- `/refactor <code>` - Get refactoring suggestions  
- `/help` - Show available commands

## 📁 Project Structure

```
terminal-code-agent/
├── src/
│   ├── components/     # React Ink UI components
│   ├── services/       # watsonx.ai integration
│   ├── types/          # TypeScript definitions
│   ├── utils/          # Helper functions
│   ├── App.tsx         # Main app
│   └── index.tsx       # Entry point
├── dist/               # Build output
└── package.json
```

## 🤝 Contributing

See [CONTRIBUTING.md](CONTRIBUTING.md) for guidelines.

## 📝 License

MIT

