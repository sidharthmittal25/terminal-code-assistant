import dotenv from 'dotenv';
import { WatsonXAI } from '@ibm-cloud/watsonx-ai';
import { IamAuthenticator } from 'ibm-cloud-sdk-core';
import type { CodeGenerationParams } from '../types/index.js';

// Load environment variables from .env file
dotenv.config();

// Initialize watsonx.ai service
const getWatsonxConfig = () => {
  const apikey = process.env.WATSONX_AI_APIKEY;
  const url = process.env.WATSONX_AI_URL || 'https://us-south.ml.cloud.ibm.com';
  const projectId = process.env.WATSONX_AI_PROJECT_ID;
  const version = process.env.WATSONX_AI_VERSION || '2024-05-31';

  if (!apikey) {
    throw new Error(
      'WATSONX_AI_APIKEY environment variable is not set. Please configure your IBM Cloud credentials.'
    );
  }

  if (!projectId) {
    throw new Error(
      'WATSONX_AI_PROJECT_ID environment variable is not set. Please configure your IBM Cloud project ID.'
    );
  }

  return {
    apikey,
    url,
    projectId,
    version,
  };
};

class WatsonxService {
  private client: WatsonXAI | null = null;

  private initClient() {
    const config = getWatsonxConfig();
    
    // Create IAM authenticator
    const authenticator = new IamAuthenticator({
      apikey: config.apikey
    });
    
    const clientConfig = {
      version: config.version,
      serviceUrl: config.url,
      authenticator: authenticator
    };
    
    console.log('[DEBUG] Client config:', { 
      version: clientConfig.version, 
      serviceUrl: clientConfig.serviceUrl,
      hasAuthenticator: !!clientConfig.authenticator
    });
    
    return WatsonXAI.newInstance(clientConfig);
  }

  async generateCode(prompt: string): Promise<string> {
    try {
      const client = this.initClient();
      const modelId = process.env.WATSONX_AI_MODEL_ID || 'ibm/granite-13b-chat-v2';
      const projectId = process.env.WATSONX_AI_PROJECT_ID!;

      console.log('[INFO] Calling watsonx.ai');
      console.log('[INFO] Model:', modelId);
      console.log('[INFO] Project:', projectId?.substring(0, 20) + '...');
      console.log('[INFO] Prompt length:', prompt.length);

      // Create a focused coding prompt
      const codingPrompt = `You are a helpful coding assistant. Provide clear, concise code examples.
      
User request: ${prompt}

Provide a complete code solution:`;

      const params = {
        input: codingPrompt,
        modelId,
        projectId,
        parameters: {
          max_new_tokens: 2000,
          temperature: 0.7,
        },
      };

      console.log('[INFO] Sending request...');
      
      // Longer timeout for coding tasks (model can be slow)
      const timeoutPromise = new Promise((_, reject) => 
        setTimeout(() => reject(new Error('Request timeout after 45 seconds - API may be slow or credentials invalid')), 45000)
      );
      
      const response = await Promise.race([
        client.generateText(params),
        timeoutPromise
      ]) as any;
      
      console.log('[INFO] Response received');
      
      if (response?.result?.results?.[0]?.generated_text) {
        const text = response.result.results[0].generated_text;
        console.log('[INFO] Generated text length:', text.length);
        return text;
      }
      
      throw new Error('No generated text in response');
    } catch (error: any) {
      console.error('[ERROR] Full error:', error);
      
      const errorMsg = error?.message || error?.toString() || 'Unknown error';
      console.error('[ERROR] Error message:', errorMsg);
      
      if (errorMsg.includes('timeout')) {
        return '⏱️ Request timed out after 45 seconds. This usually means:\n\n' +
               '1. The model is taking too long to respond\n' +
               '2. Check your network connection\n' +
               '3. Your API quota may be exceeded\n' +
               '4. Try a simpler question\n\n' +
               'Note: Large language models can be slow, especially for complex coding tasks.';
      }
      
      if (errorMsg.includes('Not Found') || errorMsg.includes('404')) {
        return '❌ API endpoint not found. Please verify:\n\n' +
               '1. WATSONX_AI_URL is correct\n' +
               '2. Model ID exists in your project\n' +
               '3. Project ID is valid';
      }
      
      if (errorMsg.includes('Unauthorized') || errorMsg.includes('401') || errorMsg.includes('403')) {
        return '🔐 Authentication failed. Please check:\n\n' +
               '1. WATSONX_AI_APIKEY is correct\n' +
               '2. Your API key has not expired\n' +
               '3. You have access to watsonx.ai';
      }
      
      throw new Error(errorMsg);
    }
  }

  async explainCode(code: string): Promise<string> {
    const client = this.initClient();
    const modelId = process.env.WATSONX_AI_MODEL_ID || 'ibm/granite-13b-chat-v2';

    try {
      const params = {
        input: `You are a code explainer. Provide clear explanations of what code does.\n\nExplain this code:\n\n${code}`,
        modelId,
        projectId: process.env.WATSONX_AI_PROJECT_ID!,
        parameters: {
          max_new_tokens: 1500,
          temperature: 0.5,
        },
      };

      const response = await client.generateText(params);
      return response.result.results[0].generated_text;
    } catch (error) {
      console.error('Watsonx.ai API error:', error);
      throw new Error(
        `Failed to explain code: ${error instanceof Error ? error.message : 'Unknown error'}`
      );
    }
  }

  async refactorCode(code: string, improvements: string): Promise<string> {
    const client = this.initClient();
    const modelId = process.env.WATSONX_AI_MODEL_ID || 'ibm/granite-13b-chat-v2';

    try {
      const params = {
        input: `You are a code refactoring expert. Provide improved, clean code based on requirements.\n\nRefactor this code${improvements ? ` to: ${improvements}` : ''}:\n\n${code}`,
        modelId,
        projectId: process.env.WATSONX_AI_PROJECT_ID!,
        parameters: {
          max_new_tokens: 2000,
          temperature: 0.6,
        },
      };

      const response = await client.generateText(params);
      return response.result.results[0].generated_text;
    } catch (error) {
      console.error('Watsonx.ai API error:', error);
      throw new Error(
        `Failed to refactor code: ${error instanceof Error ? error.message : 'Unknown error'}`
      );
    }
  }
}

export const watsonxService = new WatsonxService();

