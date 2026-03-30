# OpenRouter Models for Multilingual Support

## 🏆 BEST MODELS FOR MULTILINGUAL (Ranked)

### 1. **Claude 3.5 Sonnet** (MOST RELIABLE) ⭐
**Model ID:** `anthropic/claude-3.5-sonnet`
- **Cost:** $3/1M input, $15/1M output (very cheap)
- **Multilingual:** Excellent - respects language instructions perfectly
- **Speed:** Medium (2-3 seconds typical)
- **Why it works:** Claude is trained to follow system prompts precisely
- **Best for:** Tamil, Marathi, Malayalam, Hindi, and any language

**Test Command:**
```
System: "Respond ONLY in Tamil (தமிழ்). Every word must be in Tamil script."
User: "Hello, how are you?"
Expected: "வணக்கம், நான் நன்றாக இருக்கிறேன்."
```

### 2. **Claude 3 Opus** (POWERFUL BUT SLOWER)
**Model ID:** `anthropic/claude-3-opus`
- **Cost:** $15/1M input, $75/1M output
- **Multilingual:** Excellent - even better at nuanced responses
- **Speed:** Slower (4-5 seconds)
- **Why use:** For complex queries needing perfect multilingual semantics

### 3. **Mistral Large** (FAST & CAPABLE) 
**Model ID:** `mistralai/mistral-large`
- **Cost:** $2/1M input, $6/1M output (cheapest)
- **Multilingual:** Good - respects language instructions
- **Speed:** Fast (1-2 seconds)
- **Why use:** Budget-friendly, decent multilingual support

### 4. **GPT-4 Turbo** (FALLBACK OPTION)
**Model ID:** `openai/gpt-4-turbo`
- **Cost:** $10/1M input, $30/1M output
- **Multilingual:** Excellent - OpenAI's best
- **Speed:** Medium (2-3 seconds)
- **Why use:** Only if Claude fails

### ❌ AVOID FOR MULTILINGUAL
- ❌ **Llama models** (Groq or OpenRouter) - Poor language instruction following
- ❌ **Gemma models** - Limited multilingual support
- ❌ **Mixtral** - Mixed results with languages

---

## 🔧 HOW TO SWITCH TO OPENROUTER

### Step 1: Get Free OpenRouter API Key
1. Go to https://openrouter.ai
2. Sign up (free, no credit card needed initially)
3. Copy your API key from settings
4. OpenRouter gives you **$5 free credits** to test

### Step 2: Update `.env` File
```env
# Replace VITE_GROQ_API_KEY with OPENROUTER
VITE_OPENROUTER_API_KEY=your_openrouter_api_key_here
# Or keep VITE_GROQ_API_KEY for fallback
```

### Step 3: Modify `llmService.js`
Replace the Groq implementation with OpenRouter:

```javascript
// LLM Service using OpenRouter API
// Support for 100+ models including Claude, GPT-4, Mistral, etc.

const OPENROUTER_API_URL = 'https://openrouter.ai/api/v1/chat/completions';

// OpenRouter's best multilingual models
const MODELS = {
  best: 'anthropic/claude-3.5-sonnet',        // Best multilingual
  cheap: 'mistralai/mistral-large',           // Fastest & cheapest
  powerful: 'anthropic/claude-3-opus',        // Most capable
  fallback: 'openai/gpt-4-turbo'              // Reliable
};

class LLMService {
  constructor(apiKey = null) {
    // Try OpenRouter first, fallback to Groq
    this.apiKey = apiKey || 
                  import.meta.env.VITE_OPENROUTER_API_KEY ||
                  import.meta.env.VITE_GROQ_API_KEY || '';
    this.apiProvider = this.apiKey ? 'openrouter' : 'unknown';
    this.model = MODELS.best;
    this.maxTokens = 150;
    this.temperature = 0.7;
    this.timeout = 20000; // OpenRouter slightly slower
    this.conversationHistory = [];
    this.maxHistory = 10;
  }

  setModel(modelKey) {
    if (MODELS[modelKey]) {
      this.model = MODELS[modelKey];
    } else {
      // Allow full model IDs like 'anthropic/claude-3-opus'
      this.model = modelKey;
    }
  }

  async sendMessage(message, context = '', isNewConversation = false) {
    if (!this.apiKey) {
      throw new Error('OpenRouter API key not set. Get free key at https://openrouter.ai');
    }

    if (isNewConversation) {
      this.conversationHistory = [];
    }

    const messages = [];
    
    if (context) {
      messages.push({
        role: 'system',
        content: context
      });
    }

    messages.push(...this.conversationHistory);
    messages.push({
      role: 'user',
      content: message
    });

    try {
      const response = await fetch(OPENROUTER_API_URL, {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${this.apiKey}`,
          'HTTP-Referer': window.location.origin,
          'X-Title': 'AI Voice Assistant',
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          model: this.model,
          messages: messages,
          max_tokens: this.maxTokens,
          temperature: this.temperature,
          top_p: 0.9
        })
      });

      if (!response.ok) {
        const error = await response.json();
        throw new Error(`OpenRouter API error: ${error.error?.message || response.statusText}`);
      }

      const data = await response.json();
      const assistantMessage = data.choices[0].message.content;

      // Store in history for context
      this.conversationHistory.push({ role: 'user', content: message });
      this.conversationHistory.push({ role: 'assistant', content: assistantMessage });

      // Keep history trimmed
      if (this.conversationHistory.length > this.maxHistory * 2) {
        this.conversationHistory = this.conversationHistory.slice(-this.maxHistory * 2);
      }

      return assistantMessage;
    } catch (error) {
      console.error('OpenRouter error:', error);
      throw error;
    }
  }
}

export default new LLMService();
```

---

## 📊 COST COMPARISON (per 1000 requests)

| Model | Input Cost | Output Cost | Daily Cost (1000 req/day) |
|-------|-----------|-----------|--------------------------|
| **Claude 3.5 Sonnet** | $0.003 | $0.015 | ~$0.54 |
| **Mistral Large** | $0.002 | $0.006 | ~$0.20 |
| **Claude 3 Opus** | $0.015 | $0.075 | ~$2.70 |
| **GPT-4 Turbo** | $0.010 | $0.030 | ~$1.20 |
| **Groq (current)** | FREE | FREE | FREE (but doesn't work!) |

---

## ✅ TESTING CHECKLIST

After switching to OpenRouter Claude:

### Test Tamil
```
System: "RESPOND IN TAMIL ONLY. Every word in Tamil script தமிழ்"
User: "வணக்கம். நீ யார்?"
Expected: Full Tamil response in தமிழ் script
```

### Test Marathi
```
System: "RESPOND IN MARATHI ONLY. Every word in Devanagari मराठी"
User: "नमस्कार. तू कोण?"
Expected: Full Marathi response in मराठी script
```

### Test Malayalam
```
System: "RESPOND IN MALAYALAM ONLY. Every word in malayalam script മലയാളം"
User: "ഹലോ. നിനക്ക് ഏതാണ്?"
Expected: Full Malayalam response in മലയാളം script
```

---

## 🚀 QUICK SETUP (Copy-Paste Ready)

### Option A: Update ONLY the API call in llmService.js

Find this in your current `llmService.js`:
```javascript
const GROQ_API_URL = 'https://api.groq.com/openai/v1/chat/completions';
```

Replace with:
```javascript
const OPENROUTER_API_URL = 'https://openrouter.ai/api/v1/chat/completions';
```

And update the fetch call to use OpenRouter headers:
```javascript
const response = await fetch(OPENROUTER_API_URL, {
  method: 'POST',
  headers: {
    'Authorization': `Bearer ${this.apiKey}`,
    'HTTP-Referer': window.location.origin,
    'X-Title': 'AI Voice Assistant',
    'Content-Type': 'application/json'
  },
  // ... rest of config
});
```

### Option B: Full Replacement
Use the complete llmService.js code above (cleaner, recommended)

---

## 💡 WHICH MODEL TO CHOOSE?

**For YOUR app (multilingual voice assistant):**

- **Best:** Claude 3.5 Sonnet ($0.003/$0.015) - **RECOMMENDED**
  - Respects language instructions perfectly
  - Fast enough for voice
  - Cheapest premium option
  
- **Budget:** Mistral Large ($0.002/$0.006) - Good if tight on budget
  - Decent multilingual support
  - Faster than Claude
  - Cheapest overall
  
- **Safest:** Claude 3 Opus - Enterprise-grade quality
  - Overkill for this use case
  - Better for complex queries

---

## ⚠️ TESTING BEFORE PRODUCTION

1. **Get free $5 credits** on OpenRouter
2. **Test all your languages** (Tamil, Marathi, Malayalam, Hindi)
3. **Check response quality** - compare with Groq
4. **Monitor costs** - Dashboard shows real-time usage
5. **Only then** switch completely from Groq (keep as fallback)

---

## 🔄 HYBRID SETUP (RECOMMENDED)

Keep both Groq and OpenRouter, use OpenRouter as primary:

```javascript
const LLMService = {
  providers: {
    openrouter: {
      apiKey: import.meta.env.VITE_OPENROUTER_API_KEY,
      url: 'https://openrouter.ai/api/v1/chat/completions'
    },
    groq: {
      apiKey: import.meta.env.VITE_GROQ_API_KEY,
      url: 'https://api.groq.com/openai/v1/chat/completions'
    }
  },
  
  async sendMessage(message, context, provider = 'openrouter') {
    // Try OpenRouter first, fallback to Groq
    try {
      return await this.callAPI(this.providers.openrouter, message, context);
    } catch (error) {
      console.warn('OpenRouter failed, falling back to Groq:', error);
      return await this.callAPI(this.providers.groq, message, context);
    }
  }
};
```

---

## 📞 SUPPORT

- **OpenRouter Status:** https://status.openrouter.ai
- **OpenRouter Docs:** https://openrouter.ai/docs
- **Model List:** https://openrouter.ai/models (shows live pricing)
- **Community:** https://discord.gg/openrouter
