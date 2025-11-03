#!/bin/bash
echo "Checking your .env configuration..."
echo ""
if [ -f .env ]; then
  echo "✅ .env file exists"
  echo ""
  echo "Contents:"
  cat .env | sed 's/WATSONX_AI_APIKEY=.*/WATSONX_AI_APIKEY=***HIDDEN***/' | sed 's/WATSONX_AI_PROJECT_ID=.*/WATSONX_AI_PROJECT_ID=***HIDDEN***/'
else
  echo "❌ No .env file found"
  echo "Run: cp .env.example .env"
  exit 1
fi
echo ""
echo "Environment variables loaded:"
if [ -n "$WATSONX_AI_APIKEY" ]; then
  echo "✅ WATSONX_AI_APIKEY is set"
else
  echo "❌ WATSONX_AI_APIKEY is not set"
fi

if [ -n "$WATSONX_AI_URL" ]; then
  echo "✅ WATSONX_AI_URL: $WATSONX_AI_URL"
else
  echo "❌ WATSONX_AI_URL is not set"
fi

if [ -n "$WATSONX_AI_PROJECT_ID" ]; then
  echo "✅ WATSONX_AI_PROJECT_ID is set"
else
  echo "❌ WATSONX_AI_PROJECT_ID is not set"
fi
