// LLM Service using OpenRouter API
// Support for 100+ models including Claude, GPT-4, Mistral, etc.
// BEST FOR MULTILINGUAL: Claude models respect language instructions perfectly

const OPENROUTER_API_URL = 'https://openrouter.ai/api/v1/chat/completions';

// OpenRouter's best multilingual models
// Claude 3.5 Sonnet = BEST for multilingual (respects language instructions)
const MODELS = {
  // Claude 3.5 Sonnet - BEST FOR MULTILINGUAL ⭐
  quick: 'anthropic/claude-3.5-sonnet',
  // Mistral Large - Fast & cheap
  balanced: 'mistralai/mistral-large',
  // Claude 3 Opus - Most powerful
  capable: 'anthropic/claude-3-opus'
};

class LLMService {
  constructor(apiKey = null) {
    // Use OpenRouter API key (get free from https://openrouter.ai)
    this.apiKey = apiKey || import.meta.env.VITE_OPENROUTER_API_KEY || import.meta.env.VITE_GROQ_API_KEY || '';
    this.model = MODELS.quick; // Default to Claude 3.5 Sonnet (best for languages)
    this.maxTokens = 150; // Keep responses concise but natural
    this.temperature = 0.7; // Balance creativity
    this.timeout = 20000; // 20 second timeout (OpenRouter slightly slower)
    this.conversationHistory = [];
    this.maxHistory = 10; // Keep last 10 exchanges
  }

  /**
   * Set API key
   * @param {string} apiKey
   */
  setApiKey(apiKey) {
    this.apiKey = apiKey;
  }

  /**
   * Set model
   * @param {string} modelKey - 'quick', 'balanced', 'capable' or full model ID
   */
  setModel(modelKey) {
    if (MODELS[modelKey]) {
      this.model = MODELS[modelKey];
    } else if (typeof modelKey === 'string' && !modelKey.includes('/')) {
      // Assume it's a Groq model ID (just name, not full path)
      this.model = modelKey;
    }
  }

  /**
   * Send message to Groq
   * @param {string} message - User message
   * @param {string} context - System context (store info, language)
   * @param {boolean} isNewConversation - Reset history flag
   * @returns {Promise<string>} - Model response
   */
  async sendMessage(message, context = '', isNewConversation = false) {
    if (!this.apiKey) {
      throw new Error('Groq API key not configured. Please set VITE_GROQ_API_KEY in .env file');
    }

    // Reset history if new conversation
    if (isNewConversation) {
      this.conversationHistory = [];
    }

    // Build messages array (OpenAI format)
    const messages = [];

    // Add system prompt
    if (context) {
      messages.push({
        role: 'system',
        content: context
      });
    }

    // Add conversation history
    messages.push(...this.conversationHistory);

    // Add current user message
    messages.push({
      role: 'user',
      content: message
    });

    try {
      const response = await fetch(OPENROUTER_API_URL, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${this.apiKey}`,
          'HTTP-Referer': window.location.origin,
          'X-Title': 'AI Voice Assistant'
        },
        body: JSON.stringify({
          model: this.model,
          messages: messages,
          max_tokens: this.maxTokens,
          temperature: this.temperature,
          stream: false // No streaming for simplicity
        }),
        signal: AbortSignal.timeout(this.timeout)
      });

      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        console.error('OpenRouter API error:', errorData);

        if (response.status === 401) {
          throw new Error('Invalid OpenRouter API key. Get free key at https://openrouter.ai');
        } else if (response.status === 429) {
          throw new Error('OpenRouter rate limit exceeded. Try again in a moment.');
        } else if (response.status === 400) {
          const errorMsg = errorData.error?.message || 'Bad request';
          throw new Error(`Invalid request: ${errorMsg}`);
        } else if (response.status === 503) {
          throw new Error('OpenRouter server busy. Please try again in a few seconds.');
        } else {
          throw new Error(`API error: ${response.status} - ${errorData.error?.message || 'Unknown error'}`);
        }
      }

      const data = await response.json();

      if (!data.choices || !data.choices[0] || !data.choices[0].message?.content) {
        throw new Error('Invalid response format from API');
      }

      const assistantMessage = data.choices[0].message.content.trim();

      // Update conversation history
      this.conversationHistory.push(
        { role: 'user', content: message },
        { role: 'assistant', content: assistantMessage }
      );

      // Trim history if too long
      if (this.conversationHistory.length > this.maxHistory * 2) {
        this.conversationHistory = this.conversationHistory.slice(-this.maxHistory * 2);
      }

      return assistantMessage;

    } catch (error) {
      if (error.name === 'AbortError') {
        throw new Error('Request timeout. The service is taking too long to respond.');
      }
      console.error('Groq request failed:', error);
      throw error;
    }
  }

  /**
   * Clear conversation history
   */
  clearHistory() {
    this.conversationHistory = [];
  }

  /**
   * Get conversation history
   * @returns {Array}
   */
  getHistory() {
    return [...this.conversationHistory];
  }

  /**
   * Check if API key is configured
   * @returns {boolean}
   */
  isConfigured() {
    return !!this.apiKey && this.apiKey.length > 10;
  }

  /**
   * Get available models
   * @returns {Object}
   */
  static getModels() {
    return { ...MODELS };
  }
}

// Export singleton instance
export const llmService = new LLMService();

// Also export as default for direct instantiation
export default LLMService;
