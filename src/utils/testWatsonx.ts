import dotenv from 'dotenv';

// Load environment variables
dotenv.config();

console.log('Testing watsonx.ai configuration...\n');

// Check required environment variables
const requiredVars = [
  'WATSONX_AI_APIKEY',
  'WATSONX_AI_URL',
  'WATSONX_AI_PROJECT_ID',
];

console.log('Environment Variables:');
console.log('- WATSONX_AI_APIKEY:', process.env.WATSONX_AI_APIKEY ? '✅ Set' : '❌ Missing');
console.log('- WATSONX_AI_URL:', process.env.WATSONX_AI_URL || 'Not set');
console.log('- WATSONX_AI_PROJECT_ID:', process.env.WATSONX_AI_PROJECT_ID ? '✅ Set' : '❌ Missing');
console.log('- WATSONX_AI_MODEL_ID:', process.env.WATSONX_AI_MODEL_ID || 'ibm/granite-13b-chat-v2 (default)');
console.log('- WATSONX_AI_VERSION:', process.env.WATSONX_AI_VERSION || '2024-05-31 (default)');

const missing = requiredVars.filter(v => !process.env[v]);

if (missing.length > 0) {
  console.log('\n❌ Missing required environment variables:', missing.join(', '));
  console.log('\nPlease create a .env file with these variables.');
  process.exit(1);
}

console.log('\n✅ All required environment variables are set!');
console.log('\nTo test the API call, run: bun run dev');

