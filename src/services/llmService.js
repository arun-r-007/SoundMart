// LLM Service using Groq or OpenRouter API
// Support for 100+ models including Claude, Llama 3, Mistral, etc.

const OPENROUTER_API_URL = 'https://openrouter.ai/api/v1/chat/completions';
const GROQ_API_URL = 'https://api.groq.com/openai/v1/chat/completions';

// OpenRouter's best models for conversational AI
const MODELS = {
  // Llama 3.3 70B - free and incredibly fast
  quick: 'meta-llama/llama-3.3-70b-instruct:free',
  balanced: 'anthropic/claude-3.5-sonnet',
  capable: 'anthropic/claude-3-opus'
};

class LLMService {
  constructor(apiKey = null) {
    // Prefer Groq because it is 100% free with massive rate limits
    this.apiKey = apiKey || import.meta.env.VITE_GROQ_API_KEY || import.meta.env.VITE_OPENROUTER_API_KEY || '';
    this.model = MODELS.quick;
    this.maxTokens = 400; // Enough for voice response + ORDER_ACTION JSON
    this.temperature = 0.7; // More consistent for ordering
    this.timeout = 25000; // 25 second timeout
    this.conversationHistory = [];
    this.maxHistory = 8; // Keep last 8 exchanges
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
      // Assume it's a Groq model ID
      this.model = modelKey;
    }
  }

  /**
   * Send message to API
   * @param {string} message - User message
   * @param {string} context - System context (store info, language)
   * @param {boolean} isNewConversation - Reset history flag
   * @returns {Promise<string>} - Model response
   */
  async sendMessage(message, context = '', isNewConversation = false) {
    if (!this.apiKey) {
      throw new Error('API key not configured. Please set VITE_GROQ_API_KEY or VITE_OPENROUTER_API_KEY in .env file');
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

    const isGroq = this.apiKey.startsWith('gsk_');
    const apiUrl = isGroq ? GROQ_API_URL : OPENROUTER_API_URL;
    let requestModel = this.model;

    // Use Groq's insanely fast native llama model if using Groq key
    if (isGroq && requestModel.includes('/')) {
      requestModel = 'llama-3.3-70b-versatile';
    }

    try {
      const response = await fetch(apiUrl, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${this.apiKey}`,
          'HTTP-Referer': window.location.origin,
          'X-Title': 'AI Voice Assistant'
        },
        body: JSON.stringify({
          model: requestModel,
          messages: messages,
          max_tokens: this.maxTokens,
          temperature: this.temperature,
          stream: false
        }),
        signal: AbortSignal.timeout(this.timeout)
      });

      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        console.error('API error:', errorData);

        if (response.status === 401) {
          throw new Error('Invalid API key.');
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
