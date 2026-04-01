# 🛒 QuickMart AI Voice Assistant

A complete real-time AI voice bot for supermarkets built with React and Tailwind CSS. This application allows users to interact using natural speech, with the assistant responding conversationally to help with product queries, prices, offers, and store navigation.

## ✨ Features

- 🔴 **Real-time Voice Recognition**: Browser-native Web Speech API for speech-to-text
- 🎯 **Multi-language Support**: Automatic detection of Tamil and English, responds in the same language
- 🤖 **AI-Powered Responses**: Powered by Groq's fast, free LLM models
- 🔊 **Natural Voice Synthesis**: Web Speech Synthesis API for high-quality text-to-speech
- 🎨 **Modern UI**: Clean, responsive design with Tailwind CSS
- ⚡ **Fast & Efficient**: Near real-time response with minimal latency
- 🔄 **Continuous Conversation**: Maintains context across interactions
- 🛑 **Smart Interruption**: Automatically stops speech when user interrupts
- 📱 **Mobile Friendly**: Fully responsive across all devices

## 🏗️ Architecture

```
src/
├── services/
│   ├── speechRecognition.js  # Web Speech API wrapper (continuous mode, silence detection)
│   ├── textToSpeech.js       # Speech synthesis with voice selection
│   ├── llmService.js         # Groq API integration with conversation history
│   └── conversationContext.js # State management for conversation flow
├── hooks/
│   └── useVoiceAssistant.js  # Main hook orchestrating all services
├── components/
│   ├── Header.jsx            # App header with branding
│   ├── StatusIndicator.jsx   # Current status display (Listening, Processing, Speaking)
│   ├── VoiceButton.jsx       # Main microphone button with visual states
│   ├── TranscriptDisplay.jsx # Live transcript and conversation history
│   ├── ResponseDisplay.jsx   # Assistant's response with animations
│   ├── ThinkingIndicator.jsx # Loading states and processing indicators
│   └── WaveformAnimation.jsx # Audio waveform visual effects (bonus)
├── utils/
│   ├── languageDetector.js   # Tamil/English language detection
│   └── prompts.js            # (combined in languageDetector.js)
├── App.jsx                   # Main application component
├── main.jsx                 # React entry point
└── index.css                # Tailwind + custom animations
```

## 📋 Data Flow

```
1. User clicks microphone button
   ↓
2. SpeechRecognitionService starts listening (continuous mode)
   ↓
3. Speech detected → interim results → final transcript
   ↓
4. LanguageDetector identifies language (Tamil/English)
   ↓
5. LLMService sends transcript + system prompt to Groq API
   ↓
6. API returns response in detected language
   ↓
7. TextToSpeechService converts response to speech
   ↓
8. Audio plays to user
   ↓
9. Conversation context updates and maintains history
   ↓
10. Ready for next interaction (continuous loop)
```

## 🚀 Getting Started

### Prerequisites

- Node.js 18+ installed
- npm or yarn package manager
- Modern browser with Web Speech API support (Chrome, Edge, Safari recommended)

### Installation

1. **Clone and install dependencies**:
```bash
npm install
```

2. **Configure environment variables**:
   - Copy `.env.example` to `.env`:
   ```bash
   cp .env.example .env
   ```
   - Get your free API key from [Groq Console](https://console.groq.com/keys)
   - Add it to `.env`:
   ```env
   VITE_GROQ_API_KEY=your_groq_api_key_here
   ```

3. **Start the development server**:
```bash
npm run dev
```

4. Open your browser to `http://localhost:5173` (or the port shown in terminal)

### Browser Permissions

The app needs microphone access. When prompted, click **Allow**.

**Important**: For best Tamil speech recognition, use Chrome or Edge with system language support enabled.

## 📓 Required Environment Variables

| Variable | Description | Required |
|----------|-------------|----------|
| `VITE_GROQ_API_KEY` | Groq API key for LLM access | Yes |
| `VITE_OPENROUTER_API_KEY` | OpenRouter API key (fallback only) | No |

**Primary**: Get a free API key from [Groq Console](https://console.groq.com/keys) - fast, unlimited, no cost.

**Optional Fallback**: You can also add an OpenRouter API key from [openrouter.ai](https://openrouter.ai) as a backup if Groq has issues.

## 💡 Usage Guide

1. **Click the microphone button** to start listening
2. **Speak naturally** - examples:
   - *"Where is rice?"*
   - *"What is the price of milk?"*
   - *"Show me offers on vegetables"*
   - *"How much do eggs cost?"*
   - *"Where can I find sugar?"*
3. The assistant will **respond in the same language** you used
4. **Tap again** to stop listening, or simply wait for auto-stop (2 seconds of silence)
5. Use **"New Conversation"** to start fresh
6. Use **"Retry Last"** to repeat your last query
7. **"Stop All"** cancels any ongoing speech

### Supermarket Use Cases

The assistant is optimized for:
- ✅ Product location queries (finding items in store aisles)
- ✅ Price inquiries for common grocery items
- ✅ Current offers and discounts
- ✅ Store navigation (aisle locations, opening hours)
- ✅ FAQs (store hours, contact info)

### Store Information (Customizable)

The assistant comes pre-configured with QuickMart's store layout. To customize:

Edit `src/utils/languageDetector.js` and update the `getSystemPrompt()` function with your store's:
- Store layout/aisle information
- Current offers and discounts
- Store hours
- Contact details

## 🔧 Technical Details

### Speech Recognition
- **API**: Web Speech API (`SpeechRecognition` / `webkitSpeechRecognition`)
- **Mode**: Continuous listening with interim results
- **Silence Detection**: Auto-stops after 2 seconds of silence
- **Languages**: Tamil (`ta-IN`) and English (`en-US`) with auto-detection

### Language Detection
- Tamil Unicode character range detection
- Common word lists for both languages
- Fallback to English if detection is uncertain
- Updates per conversation, maintains consistency

### LLM Integration
- **Provider**: Groq.com ( blazing fast LPU hardware )
- **Model**: `llama-3.3-70b-versatile` (default - excellent quality)
- **Alternatives**: `llama-3.1-8b-instant`, `gemma2-9b-it`
- **Features**: Conversation history, optimized prompts, short responses (max 150 tokens)
- **Cost**: Completely free, no rate limits

### Text-to-Speech
- **API**: Web Speech Synthesis (`speechSynthesis`)
- **Voice Selection**: Auto-selects Tamil or English voices based on language
- **Rate**: 1.0x (adjustable, configurable in service)
- **Interruption**: Automatically cancels ongoing speech on new user input

### Performance Optimizations
- Audio playback cancellation to prevent overlap
- Speech recognition auto-restart for continuous mode
- Efficient state management with React hooks
- Minimal re-renders with proper refs
- 15-second API timeout with abort controller (Groq is usually faster)

## 🎨 Customization

### Change Store Information

```javascript
// src/utils/languageDetector.js
export function getSystemPrompt(language) {
  // Customize the store layout, offers, and details here
}
```

### Change Voice Properties

```javascript
// src/services/textToSpeech.js
this.rate = 1.0;     // Speed: 0.1-10
this.pitch = 1.0;    // Pitch: 0-2
this.volume = 1.0;   // Volume: 0-1
```

### Change Speech Recognition Settings

```javascript
// src/services/speechRecognition.js
this.silenceThreshold = 2000; // Silence timeout in ms (default: 2000)
```

### Switch LLM Model

```javascript
// src/services/llmService.js
const MODELS = {
  quick: 'llama-3.3-70b-versatile',      // Best quality (default)
  balanced: 'llama-3.1-8b-instant',     // Fastest response
  capable: 'gemma2-9b-it'                // Google Gemma 2
};
this.model = MODELS.balanced; // Change default
```

## 🐛 Troubleshooting

### Speech Recognition Not Working
- Ensure microphone permissions are granted in browser
- Check browser console for errors
- Use Chrome/Edge for best compatibility
- Ensure site is served over HTTPS or localhost (required for microphone access)

### No Speech Output
- Check if text-to-speech is supported in your browser
- Ensure audio is not muted
- Some browsers block autoplay - click the button first
- Check voice availability in console (`textToSpeech.getVoiceCount()`)

### API Errors
- Verify your Groq API key is correct in `.env`
- Groq free tier has no strict limits but may queue during high demand
- If you see 503, the model is loading - wait a minute and retry
- Try a different model in `llmService.js` (llama-3.1-8b-instant is fastest)

### Tamil Not Working
- Tamil speech recognition requires Chrome/Edge with Tamil language pack
- Install Tamil language support in your OS
- Set system language to include Tamil
- Check `navigator.languages` in console
- Tamil TTS may have limited voice options depending on OS

### Continuous Mode Not Working
- Some browsers don't support continuous mode
- Check `this.recognition.continuous` in console
- If not supported, the app will auto-restart after each result
- Increase silence threshold if stopping too early

## 📱 Browser Compatibility

| Feature | Chrome | Edge | Safari | Firefox |
|---------|--------|------|--------|---------|
| Speech Recognition | ✅ | ✅ | ✅ | ❌ |
| Speech Synthesis | ✅ | ✅ | ✅ | ✅ |
| Groq API | ✅ | ✅ | ✅ | ✅ |

**Recommended**: Chrome or Edge for full functionality including continuous speech recognition.

## 🎁 Bonus Features Implemented

- ✅ Voice waveform animation while speaking
- ✅ "Thinking" indicator with processing steps
- ✅ Conversation history display
- ✅ Retry last message functionality
- ✅ Stop all button to cancel ongoing actions
- ✅ New conversation reset
- ✅ Smooth animations and visual feedback
- ✅ Status rings with color coding
- ✅ Graceful error handling with user-friendly messages

## 📝 License

This project is open source and available for educational purposes.

## 🤝 Contributing

Feel free to customize this template for your specific supermarket needs:
- Add inventory database integration
- Implement payment system
- Add user accounts with preferences
- Integrate with actual store layout maps
- Add product images and details
- Implement order placement via voice
- Add multi-user support

## 🔗 Resources

- [Web Speech API Docs](https://developer.mozilla.org/en-US/docs/Web/API/Web_Speech_API)
- [Groq Console](https://console.groq.com) - Get free API key (blazing fast)
- [Tailwind CSS](https://tailwindcss.com)
- [React Documentation](https://react.dev)

---

Built with ❤️ using React, Tailwind CSS, and Web APIs
