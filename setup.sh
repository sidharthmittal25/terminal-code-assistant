#!/bin/bash

echo "🚀 Terminal Code Agent - Setup Script"
echo "======================================"
echo ""

# Check if Bun is installed
if ! command -v bun &> /dev/null; then
    echo "❌ Bun is not installed."
    echo "📦 Installing Bun..."
    curl -fsSL https://bun.sh/install | bash
    export BUN_INSTALL="$HOME/.bun"
    export PATH="$BUN_INSTALL/bin:$PATH"
    echo "✅ Bun installed successfully"
else
    echo "✅ Bun is already installed"
fi

echo ""
echo "📦 Installing dependencies..."
bun install

if [ ! -f .env ]; then
    echo ""
    echo "⚙️  Setting up environment file..."
    cp .env.example .env
    echo "📝 Please edit .env with your IBM Cloud credentials"
else
    echo "✅ .env file already exists"
fi

echo ""
echo "✨ Setup complete!"
echo ""
echo "Next steps:"
echo "1. Edit .env with your IBM Cloud credentials"
echo "2. Run: bun run dev"
echo ""
echo "For more help, see QUICK_START.md"

