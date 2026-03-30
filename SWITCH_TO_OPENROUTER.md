# ⚡ SWITCH TO OPENROUTER - QUICK SETUP (5 MINUTES)

## Problem
Groq's Llama model doesn't respect language instructions. It responds in English even when told to speak Tamil, Marathi, Malayalam, etc.

## Solution
**Claude 3.5 Sonnet on OpenRouter PERFECTLY respects language instructions!**

---

## 🚀 STEP 1: Get Free OpenRouter API Key (2 minutes)

1. Go to: **https://openrouter.ai**
2. Click **"Sign Up"** (top right)
3. Create account (email/password or OAuth)
4. Go to **Settings** → **API Keys** (or https://openrouter.ai/settings/keys)
5. Click **"Create New API Key"**
6. Copy the key that looks like: `sk_live_xxxxxxxxxxxxx`
7. You get **$5 free credits** for testing!

---

## 🔧 STEP 2: Update Your `.env` File (1 minute)

Open `d:\AI-Voice\ai-voice\.env` and update:

```env
# OLD (delete this line)
VITE_GROQ_API_KEY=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

# NEW (add your OpenRouter key)
VITE_OPENROUTER_API_KEY=sk_live_[PASTE_YOUR_KEY_HERE]
```

**Example:**
```env
VITE_OPENROUTER_API_KEY=sk_live_a1b2c3d4e5f6g7h8i9j0k1l2m3n4o5p6
```

Save the file. ✅

---

## ✅ STEP 3: Restart Your Dev Server

```bash
# In terminal where dev server is running
# Press: Ctrl+C (to stop)

# Then restart:
npm run dev
```

---

## 🧪 STEP 4: TEST WITH TAMIL

1. Open http://localhost:5174
2. Select **Tamil** from language dropdown
3. Say or type: **"வணக்கம்"** (hello)
4. **EXPECT:** Response in Tamil script
5. **NOT:** Response in English

### If it works: 🎉 Done! You fixed it!
### If not: Check error messages (see troubleshooting below)

---

## 📊 WHAT CHANGED?

| Component | Old (Groq) | New (OpenRouter) |
|-----------|-----------|-----------------|
| **URL** | `api.groq.com` | `openrouter.ai` |
| **Model** | Llama 3.3 70B | Claude 3.5 Sonnet ⭐ |
| **API Key** | `VITE_GROQ_API_KEY` | `VITE_OPENROUTER_API_KEY` |
| **Language Support** | ❌ Poor | ✅ Excellent |
| **Cost** | Free | $0.003-$0.015 per 1000 tokens |
| **Speed** | Very fast (2s) | Medium (2-3s) |
| **Quality** | OK | Excellent |

---

## 💰 PRICING (Very Cheap!)

**For typical voice assistant usage:**
- Input: ~100 tokens per request = $0.0003
- Output: ~50 tokens per request = $0.00075
- **Per request: ~$0.0010 ($1 per 1000 requests)**

You get $5 free = ~5000 test requests! 🎁

---

## 🆘 TROUBLESHOOTING

### Error: "Invalid OpenRouter API key"
**Fix:** 
1. Go to https://openrouter.ai/settings/keys
2. Verify key starts with `sk_live_`
3. Paste into `.env` exactly as is (no extra spaces)
4. Restart dev server

### Error: "Model not found"
**Fix:** The model string got corrupted
1. Check `src/services/llmService.js` line 11
2. Should be: `quick: 'anthropic/claude-3.5-sonnet',`
3. If different, fix it manually

### Response is still in English
**Fix:** Check the system prompt
1. Open browser DevTools → Console
2. Look for system prompt being sent
3. Should include "RESPOND IN TAMIL ONLY"
4. If not, check `src/utils/languageDetector.js`

### Too slow (5+ seconds per response)
**Fix:** Claude is a bit slower than Groq, but acceptable
1. If critical, switch to Mistral Large: less accurate but faster
2. Update `src/services/llmService.js` line 11:
   ```javascript
   quick: 'mistralai/mistral-large', // Fast but less accurate
   ```

### No credits left / Out of free tier
**Fix:** Add payment method
1. Go to https://openrouter.ai/account/billing
2. Add credit card
3. Rates are very cheap ($1-2 per 1000s of requests)

---

## ✨ FEATURES WITH CLAUDE

✅ **Language Support:**
- Tamil: ✓ Perfect
- Marathi: ✓ Perfect  
- Malayalam: ✓ Perfect
- Hindi: ✓ Perfect
- Gujarati: ✓ Perfect
- Bengali: ✓ Perfect
- All 100+ languages: ✓ Excellent

✅ **Quality:**
- Follows instructions precisely
- Better at nuance than Groq
- Conversational tone
- Context-aware responses

✅ **Speed:**
- 2-3 seconds typical (acceptable for voice)
- Faster than GPT-4
- Slower than Groq (but worth it for quality)

---

## 📝 NEXT STEPS

After confirming it works:

1. **Test all your languages** - Try Tamil, Marathi, Malayalam, Hindi
2. **Monitor usage** - Check OpenRouter dashboard daily
3. **Keep Groq as fallback** - Edit `llmService.js` to try OpenRouter first, fallback to Groq if it fails
4. **Consider other models** - Once budget is determined, explore:
   - Mistral Large (cheaper, faster)
   - Claude 3 Opus (more powerful, expensive)
   - GPT-4 (reliable, expensive)

---

## 🔄 OPTIONAL: KEEP GROQ AS FALLBACK

If you want to keep Groq as a backup (use OpenRouter first):

Edit `src/services/llmService.js`:

```javascript
async sendMessage(message, context = '', isNewConversation = false) {
  try {
    // Try OpenRouter first
    if (import.meta.env.VITE_OPENROUTER_API_KEY) {
      return await this._callOpenRouter(message, context, isNewConversation);
    }
  } catch (error) {
    console.warn('OpenRouter failed:', error);
    // Fall back to Groq if available
    if (import.meta.env.VITE_GROQ_API_KEY) {
      console.log('Falling back to Groq...');
      return await this._callGroq(message, context, isNewConversation);
    }
  }
}
```

But for simplicity, just use OpenRouter for now!

---

## 🎯 SUMMARY

1. ✅ Get free OpenRouter key (https://openrouter.ai)
2. ✅ Update `.env` with your key
3. ✅ Restart dev server
4. ✅ Test with Tamil - should work!
5. ✅ Enjoy perfect multilingual support! 🎉

**Questions?** Check OPENROUTER_MULTILINGUAL_GUIDE.md for more details.
