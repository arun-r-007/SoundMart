# 🔄 Using Alternative Free LLM Models

Your AI Voice Assistant currently uses **Groq** as the LLM provider. If you want to use a different free model, here are the best alternatives:

---

## 📊 Comparison of Free LLM Providers

| Provider | Model | Free Tier | Speed | Quality | Local | Setup |
|----------|-------|-----------|-------|---------|-------|-------|
| **Groq** | Llama 3.3 70B | ✅ Unlimited | ⚡ Blazing fast | Good | No | Easy |
| **Ollama** | Any model | ✅ Truly free | 🚀 Variable | Best | ✅ Yes | Medium |
| **HuggingFace** | Any model | ✅ Limited | 📊 Slow | Very Good | No | Hard |
| **Together.ai** | Various | ✅ $5 credits | ⚡ Fast | Good | No | Easy |
| **Replicate** | Various | ✅ Free credits | 📊 Medium | Good | No | Hard |
| **OpenRouter** | Any | ✅ Some free models | ⚡ Variable | Varies | No | Easy |

---

## 🚀 Option 1: Ollama (Best for Local Use)

**Pros:** Completely free, no API key needed, run locally, privacy-focused
**Cons:** Requires setup, slower than cloud services, needs good hardware

### Installation Steps:

1. **Download Ollama**
   - Go to [ollama.ai](https://ollama.ai)
   - Download for your OS (Windows/Mac/Linux)

2. **Install a Model**
   ```bash
   ollama pull llama2
   # Or for better quality:
   ollama pull mistral
   # Or for fastest:
   ollama pull neural-chat
   ```

3. **Start Ollama Server**
   ```bash
   ollama serve
   # Server runs on http://localhost:11434
   ```

4. **Update LLM Service**
   - Edit `src/services/llmService.js`
   - Replace Groq API calls with Ollama HTTP calls

### Update Code (llmService.js):

```javascript
// Replace GROQ_API_URL with:
const OLLAMA_API_URL = 'http://localhost:11434/api/generate';

// Replace sendMessage method:
async sendMessage(message, context = '', isNewConversation = false) {
  // Reset history if new conversation
  if (isNewConversation) {
    this.conversationHistory = [];
  }

  const messages = [];
  if (context) {
    messages.push({ role: 'system', content: context });
  }
  messages.push(...this.conversationHistory);
  messages.push({ role: 'user', content: message });

  try {
    const response = await fetch(OLLAMA_API_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        model: 'mistral', // or llama2, neural-chat
        prompt: context + '\n\nUser: ' + message,
        stream: false
      }),
      signal: AbortSignal.timeout(this.timeout)
    });

    if (!response.ok) {
      throw new Error(`HTTP ${response.status}: ${response.statusText}`);
    }

    const data = await response.json();
    const assistantMessage = data.response || 'No response';
    
    // Update history
    this.conversationHistory.push({ role: 'user', content: message });
    this.conversationHistory.push({ role: 'assistant', content: assistantMessage });
    
    if (this.conversationHistory.length > this.maxHistory * 2) {
      this.conversationHistory = this.conversationHistory.slice(-this.maxHistory * 2);
    }

    return assistantMessage;
  } catch (error) {
    console.error('Ollama API error:', error);
    throw new Error(`Failed to get response: ${error.message}`);
  }
}
```

---

## 🌟 Option 2: HuggingFace (Free with API Key)

**Pros:** Huge model selection, good quality, free API key
**Cons:** Slower than Groq, limited free requests

### Setup:

1. **Get API Key**
   - Sign up at [huggingface.co](https://huggingface.co)
   - Create access token at Settings → Access Tokens

2. **Add to .env**
   ```
   VITE_HUGGINGFACE_API_KEY=hf_xxxxxxxxxxxxx
   ```

3. **Update llmService.js**

```javascript
const HUGGINGFACE_API_URL = 'https://api-inference.huggingface.co/models/mistralai/Mistral-7B-Instruct-v0.1/v1/chat/completions';

async sendMessage(message, context = '', isNewConversation = false) {
  if (!this.apiKey) {
    this.apiKey = import.meta.env.VITE_HUGGINGFACE_API_KEY;
  }

  const messages = [];
  if (context) {
    messages.push({ role: 'system', content: context });
  }
  messages.push(...this.conversationHistory);
  messages.push({ role: 'user', content: message });

  try {
    const response = await fetch(HUGGINGFACE_API_URL, {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${this.apiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        messages: messages,
        max_tokens: 150,
        temperature: 0.7
      }),
      signal: AbortSignal.timeout(this.timeout)
    });

    if (!response.ok) {
      throw new Error(`HTTP ${response.status}`);
    }

    const data = await response.json();
    const assistantMessage = data.choices[0]?.message?.content || 'No response';

    this.conversationHistory.push({ role: 'user', content: message });
    this.conversationHistory.push({ role: 'assistant', content: assistantMessage });

    if (this.conversationHistory.length > this.maxHistory * 2) {
      this.conversationHistory = this.conversationHistory.slice(-this.maxHistory * 2);
    }

    return assistantMessage;
  } catch (error) {
    throw new Error(`HuggingFace error: ${error.message}`);
  }
}
```

---

## ⚡ Option 3: Together.ai (Fast & Free Credits)

**Pros:** Fast, good model selection, $5 free credits
**Cons:** Credits might run out, requires API key

### Setup:

1. **Get API Key**
   - Sign up at [together.ai](https://together.ai)
   - Get API key from dashboard

2. **Add to .env**
   ```
   VITE_TOGETHER_API_KEY=your_key_here
   ```

3. **Update llmService.js**

```javascript
const TOGETHER_API_URL = 'https://api.together.xyz/v1/chat/completions';

async sendMessage(message, context = '', isNewConversation = false) {
  if (!this.apiKey) {
    this.apiKey = import.meta.env.VITE_TOGETHER_API_KEY;
  }

  const messages = [];
  if (context) {
    messages.push({ role: 'system', content: context });
  }
  messages.push(...this.conversationHistory);
  messages.push({ role: 'user', content: message });

  try {
    const response = await fetch(TOGETHER_API_URL, {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${this.apiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        model: 'mistralai/Mistral-7B-Instruct-v0.1',
        messages: messages,
        max_tokens: 150,
        temperature: 0.7
      }),
      signal: AbortSignal.timeout(this.timeout)
    });

    if (!response.ok) {
      throw new Error(`HTTP ${response.status}`);
    }

    const data = await response.json();
    const assistantMessage = data.choices[0]?.message?.content || 'No response';

    this.conversationHistory.push({ role: 'user', content: message });
    this.conversationHistory.push({ role: 'assistant', content: assistantMessage });

    if (this.conversationHistory.length > this.maxHistory * 2) {
      this.conversationHistory = this.conversationHistory.slice(-this.maxHistory * 2);
    }

    return assistantMessage;
  } catch (error) {
    throw new Error(`Together.ai error: ${error.message}`);
  }
}
```

---

## 🛠️ Option 4: OpenRouter (Works with Many Providers)

**Pros:** Works with many models, some free options, easy setup
**Cons:** Might have usage limits, credits can expire

### Setup:

1. **Get API Key**
   - Sign up at [openrouter.ai](https://openrouter.ai)
   - Get API key

2. **Add to .env**
   ```
   VITE_OPENROUTER_API_KEY=sk-or-xxxxx
   ```

3. **Update llmService.js**

```javascript
const OPENROUTER_API_URL = 'https://openrouter.ai/api/v1/chat/completions';

async sendMessage(message, context = '', isNewConversation = false) {
  if (!this.apiKey) {
    this.apiKey = import.meta.env.VITE_OPENROUTER_API_KEY;
  }

  const messages = [];
  if (context) {
    messages.push({ role: 'system', content: context });
  }
  messages.push(...this.conversationHistory);
  messages.push({ role: 'user', content: message });

  try {
    const response = await fetch(OPENROUTER_API_URL, {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${this.apiKey}`,
        'Content-Type': 'application/json',
        'HTTP-Referer': window.location.href,
        'X-Title': 'AI Voice Assistant'
      },
      body: JSON.stringify({
        model: 'mistralai/mistral-7b-instruct:free',
        messages: messages,
        max_tokens: 150,
        temperature: 0.7
      }),
      signal: AbortSignal.timeout(this.timeout)
    });

    if (!response.ok) {
      throw new Error(`HTTP ${response.status}`);
    }

    const data = await response.json();
    const assistantMessage = data.choices[0]?.message?.content || 'No response';

    this.conversationHistory.push({ role: 'user', content: message });
    this.conversationHistory.push({ role: 'assistant', content: assistantMessage });

    if (this.conversationHistory.length > this.maxHistory * 2) {
      this.conversationHistory = this.conversationHistory.slice(-this.maxHistory * 2);
    }

    return assistantMessage;
  } catch (error) {
    throw new Error(`OpenRouter error: ${error.message}`);
  }
}
```

---

## ⚠️ Known Issues with Different Providers

### Issue 1: Non-English Response Quality
**Problem:** Different models struggle with maintaining non-English responses

**Solutions:**
1. Use stronger system prompts (we already did this!)
2. Add retrieval detection - if response is in wrong language, retry
3. Use models known for better multilingual support:
   - Mistral-7B (good for multiple languages)
   - Llama-2 (decent multilingual)
   - GPT-3.5 via OpenRouter (best but not free)

### Issue 2: API Rate Limits
**Problem:** Free tiers have request limits

**Solution:** Add request queuing and fallback

```javascript
async sendMessage(message, context = '', isNewConversation = false) {
  try {
    // Normal request
    return await this._makeRequest(message, context, isNewConversation);
  } catch (error) {
    if (error.message.includes('rate limit')) {
      // Wait and retry
      await new Promise(r => setTimeout(r, 2000));
      return this._makeRequest(message, context, isNewConversation);
    }
    throw error;
  }
}
```

---

## 🔧 Troubleshooting

### Response Coming in English Instead of Target Language

**Cause:** Model not respecting system prompt

**Fix:** 
1. Try different model (Mistral > Llama2 > llama-3)
2. Add more context to prompt
3. Add language instruction reminder in prompt
4. Add language detection and retry logic

### Response is Slow

**Cause:** Using CPU-based model or slow API

**Fix:**
1. Switch to faster model (neural-chat, mistral-7b)
2. Use cloud provider with better infrastructure
3. Check internet connection
4. Increase timeout value

### API Key Not Working

**Cause:** Wrong format or expired

**Fix:**
1. Check .env file is in project root
2. Restart dev server after changing .env
3. Verify key in provider dashboard
4. Check if credits are available

---

## ✅ Recommendation

**For this project, I recommend:**

1. **Best for local development:** Ollama with Mistral-7B
   - Complete privacy
   - No API keys
   - Good language support
   - Free forever

2. **Best for cloud deployment:** Groq (current)
   - Already configured
   - Fast responses
   - Good multilingual support
   - Free unlimited tier

3. **Best alternative:** Together.ai with Mistral
   - Fast responses
   - Good quality
   - Free $5 credits
   - Good multilingual support

---

## 🚀 Quick Migration Checklist

When switching models:

- [ ] Update API URL in llmService.js
- [ ] Update API key in .env
- [ ] Update model name in request
- [ ] Update message format (OpenAI vs other formats)
- [ ] Update error handling
- [ ] Test language detection
- [ ] Test non-English responses
- [ ] Test speech synthesis
- [ ] Check API rate limits
- [ ] Monitor response times

---

## Need Help?

If you switch to a different model and language detection breaks:

1. Check browser console (F12) for error messages
2. Verify API key is correct
3. Test the model directly with curl:
   ```bash
   curl https://api.example.com/v1/chat/completions \
     -H "Authorization: Bearer YOUR_KEY" \
     -d '{"messages": [{"role": "user", "content": "Hi"}]}'
   ```
4. Check model's language capabilities
5. Consider adding language detection retry logic
