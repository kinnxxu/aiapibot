import axios from 'axios';
import { GoogleGenerativeAI } from '@google/generative-ai';
import { CONFIG } from '../config/settings';

/**
 * Service to handle AI interactions.
 * This is designed to be provider-independent.
 */
export const aiService = {
  /**
   * Helper to call OpenAI-compatible APIs
   */
  async callOpenAI(prompt: string, context: string) {
    const response = await axios.post(
      `${CONFIG.AI_BASE_URL}/chat/completions`,
      {
        model: CONFIG.DEFAULT_MODEL,
        messages: [
          { role: 'system', content: 'You are DocMind AI. Use this context: ' + context },
          { role: 'user', content: prompt }
        ],
      },
      {
        headers: {
          'Authorization': `Bearer ${CONFIG.AI_PROVIDER_API_KEY}`,
          'Content-Type': 'application/json',
        },
      }
    );
    return { content: response.data.choices[0].message.content, role: 'assistant' };
  },

  /**
   * Helper to call Google Gemini API
   */
  async callGemini(prompt: string, context: string) {
    const genAI = new GoogleGenerativeAI(CONFIG.AI_PROVIDER_API_KEY);
    const model = genAI.getGenerativeModel({ model: CONFIG.DEFAULT_MODEL });
    
    const fullPrompt = `You are DocMind AI.\nContext: ${context}\n\nUser Question: ${prompt}`;
    const result = await model.generateContent(fullPrompt);
    const response = await result.response;
    return { content: response.text(), role: 'assistant' };
  },

  /**
   * Main entry point for sending messages
   */
  async sendMessage(prompt: string, context: string = '') {
    if (CONFIG.USE_MOCK_DATA) {
      await new Promise<void>(resolve => setTimeout(resolve, 1000));
      return {
        content: `[MOCK - ${CONFIG.AI_PROVIDER}] Response to: ${prompt}`,
        role: 'assistant',
      };
    }

    try {
      if (CONFIG.AI_PROVIDER === 'gemini') {
        return await this.callGemini(prompt, context);
      } else {
        return await this.callOpenAI(prompt, context);
      }
    } catch (error) {
      console.error(`${CONFIG.AI_PROVIDER} Service Error:`, error);
      throw error;
    }
  },
};
