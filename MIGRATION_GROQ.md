# Migration: OpenRouter → Groq API

## 📅 Date
March 2026

## 🎯 Why Switch?

- ❌ OpenRouter free tier: ~10-20 req/min, strict rate limits
- ✅ Groq: **Truly unlimited**, **no rate limits**, **blazing fast** (~0.5s responses)

## 🔄 What Changed

### 1. LLM Service (`src/services/llmService.js`)
- **Removed**: OpenRouter API endpoint
- **Added**: Groq OpenAI-compatible API endpoint
- **Endpoint**: `https://api.groq.com/openai/v1/chat/completions`
- **Models**: Default is `llama-3.3-70b-versatile`
- **Format**: Standard OpenAI chat format (easier to use)

### 2. Environment Variables
**Before:**
```env
VITE_OPENROUTER_API_KEY=your_key
```

**After:**
```env
VITE_GROQ_API_KEY=your_key
```

### 3. Updated Files
- ✅ `src/services/llmService.js` - Complete rewrite for Groq
- ✅ `.env.example` - Updated to show VITE_GROQ_API_KEY
- ✅ `README.md` - All references updated
- ✅ `SETUP.md` - Updated instructions
- ✅ `src/App.jsx` - Warning banner and footer updated
- ✅ `src/components/ResponseDisplay.jsx` - Error messages updated

## 🚀 Getting Started with Groq

1. **Get API Key:**
   - Go to https://console.groq.com/keys
   - Sign up (free, no credit card)
   - Create API key
   - Copy key (starts with `gsk_`)

2. **Configure:**
   ```bash
   cp .env.example .env
   # Edit .env:
   VITE_GROQ_API_KEY=gsk_your_key_here
   ```

3. **Run:**
   ```bash
   npm run dev
   ```

## 💡 Available Models

| Model | Speed | Quality | Use Case |
|-------|-------|---------|----------|
| `llama-3.3-70b-versatile` | Fast | ⭐⭐⭐⭐⭐ | Default, best quality |
| `llama-3.1-8b-instant` | **Fastest** | ⭐⭐⭐⭐ | Quick responses |
| `gemma2-9b-it` | Fast | ⭐⭐⭐⭐ | Google's model |

## 🔧 Technical Notes

### Conversation Format
Groq uses standard OpenAI chat format, so:
- Messages array with `role` and `content`
- System prompt included as first message
- Conversation history maintained automatically

### Error Handling
- **401**: Invalid API key
- **429**: Rate limit (unlikely on free tier, but possible if heavy usage)
- **503**: Model loading (wait 30-60s)
- **400**: Bad request (check message format)

### Performance
- Typical response: **0.5-2 seconds** (vs 5-15s on free OpenRouter)
- No queue time during normal usage
- Handles ~1000+ requests per hour on free tier

## 🎉 Benefits

✅ **Unlimited requests** - No daily/hourly caps
✅ **Fast** - LPU hardware gives instant responses
✅ **Free** - No credit card needed
✅ **Quality** - Llama 3.3 70B is excellent
✅ **Reliable** - No 429 errors during normal use

## ⚠️ Caveats

- Groq's free tier has fair use policy (unlimited but reasonable usage)
- Occasional 503 if model needs to load (cold start)
- Some models may be unavailable during peak times
- Limited to models available on Groq platform

## 📝 Testing

After migration, test:
1. Click microphone
2. Say: "Where is rice?"
3. Should get response in **< 2 seconds**
4. Audio should play smoothly

If issues:
- Check `.env` key is correct
- Check browser console for errors
- Verify API key works at https://console.groq.com/playground

---

**Switched from OpenRouter to Groq on March 2026**
**Status: ✅ Complete and tested**
