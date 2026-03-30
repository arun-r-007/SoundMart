// Text-to-Speech Service using Web Speech Synthesis API

class TextToSpeechService {
  constructor() {
    this.synthesis = window.speechSynthesis || null;
    this.utterance = null;
    this.isSpeaking = false;
    this.onStart = null;
    this.onEnd = null;
    this.onError = null;
    this.availableVoices = [];
    this.currentVoice = null;
    this.rate = 1.0;
    this.pitch = 1.0;
    this.volume = 1.0;
    this._voicesChangedBound = null;

    // Load voices when available
    if (this.synthesis && this.synthesis.onvoiceschanged !== undefined) {
      this._voicesChangedBound = () => this.loadVoices();
      this.synthesis.onvoiceschanged = this._voicesChangedBound;
    }

    // Load voices immediately (may be available already)
    setTimeout(() => this.loadVoices(), 100);
  }

  /**
   * Load available voices
   */
  loadVoices() {
    if (!this.synthesis) {
      console.warn('Speech synthesis not available');
      return;
    }
    this.availableVoices = this.synthesis.getVoices();

    // Chrome may return empty array initially
    if (this.availableVoices.length === 0) {
      console.log('Voices not loaded yet, will retry...');
      setTimeout(() => this.loadVoices(), 500);
      return;
    }

    console.log('Loaded voices:', this.availableVoices.map(v => ({ name: v.name, lang: v.lang })));

    // Select default voice based on language
    this.selectDefaultVoice();
  }

  /**
   * Language code to ISO 639-1 mapping
   */
  languageCodeMap = {
    // Support both language names and ISO codes
    'english': 'en', 'en': 'en',
    'tamil': 'ta', 'ta': 'ta',
    'telugu': 'te', 'te': 'te',
    'kannada': 'kn', 'kn': 'kn',
    'malayalam': 'ml', 'ml': 'ml',
    'hindi': 'hi', 'hi': 'hi',
    'marathi': 'mr', 'mr': 'mr',
    'gujarati': 'gu', 'gu': 'gu',
    'bengali': 'bn', 'bn': 'bn',
    'urdu': 'ur', 'ur': 'ur',
    'punjabi': 'pa', 'pa': 'pa',
    'odia': 'or', 'or': 'or',
    'assamese': 'as', 'as': 'as',
    'nepali': 'ne', 'ne': 'ne',
    'sinhala': 'si', 'si': 'si',
    'burmese': 'my', 'my': 'my',
    'thai': 'th', 'th': 'th',
    'vietnamese': 'vi', 'vi': 'vi',
    'indonesian': 'id', 'id': 'id',
    'malay': 'ms', 'ms': 'ms',
    'khmer': 'km', 'km': 'km',
    'chinese': 'zh', 'zh': 'zh',
    'japanese': 'ja', 'ja': 'ja',
    'korean': 'ko', 'ko': 'ko',
    'arabic': 'ar', 'ar': 'ar',
    'hebrew': 'he', 'he': 'he',
    'persian': 'fa', 'fa': 'fa',
    'turkish': 'tr', 'tr': 'tr',
    'polish': 'pl', 'pl': 'pl',
    'russian': 'ru', 'ru': 'ru',
    'ukrainian': 'uk', 'uk': 'uk',
    'french': 'fr', 'fr': 'fr',
    'spanish': 'es', 'es': 'es',
    'german': 'de', 'de': 'de',
    'italian': 'it', 'it': 'it',
    'portuguese': 'pt', 'pt': 'pt',
    'dutch': 'nl', 'nl': 'nl',
    'swedish': 'sv', 'sv': 'sv',
    'danish': 'da', 'da': 'da',
    'norwegian': 'no', 'no': 'no',
    'finnish': 'fi', 'fi': 'fi'
  };

  /**
   * Select appropriate voice for language
   * @param {string} language - Language name (e.g., 'tamil', 'english') or ISO code (e.g., 'ta', 'en')
   */
  selectVoiceByLanguage(language) {
    if (this.availableVoices.length === 0) {
      console.warn('No voices available');
      return null;
    }

    // Normalize language input - convert to ISO code
    const normalizedLang = language?.toLowerCase().trim();
    const targetLang = this.languageCodeMap[normalizedLang] || 'en';

    console.log(`Selecting voice for language: ${language} (normalized: ${targetLang})`);

    // Try to find voice for target language - match browser language codes
    let voice = this.availableVoices.find(v =>
      v.lang.toLowerCase().startsWith(targetLang)
    );

    // Fallback: find any voice that contains the language code
    if (!voice) {
      voice = this.availableVoices.find(v =>
        v.lang.toLowerCase().includes(targetLang) ||
        v.name.toLowerCase().includes(normalizedLang)
      );
    }

    // If still not found and not English, try to find English voice
    if (!voice && targetLang !== 'en') {
      console.warn(`No voice found for ${targetLang}, falling back to English`);
      voice = this.availableVoices.find(v =>
        v.lang.toLowerCase().startsWith('en')
      );
    }

    // Ultimate fallback: first available voice
    if (!voice) {
      console.warn('No matching voice found, using first available');
      voice = this.availableVoices[0];
    }

    this.currentVoice = voice;
    console.log(`Selected voice: ${voice?.name} (lang: ${voice?.lang})`);
    return voice;
  }

  /**
   * Select default voice on startup
   */
  selectDefaultVoice() {
    this.selectVoiceByLanguage('english');
  }

  /**
   * Speak text
   * @param {string} text - Text to speak
   * @param {string} language - 'english' or 'tamil'
   * @param {number} rate - Speech rate (0.1-10)
   */
  speak(text, language = 'english', rate = 1.0) {
    if (!this.synthesis) {
      console.warn('Speech synthesis not available');
      this.onError?.('Speech synthesis not available');
      return;
    }

    // Cancel any ongoing speech
    this.cancel();

    if (!text || text.trim().length === 0) {
      console.warn('Empty text provided to speech');
      return;
    }

    // Create utterance
    this.utterance = new SpeechSynthesisUtterance(text);

    // Select voice for language
    const voice = this.selectVoiceByLanguage(language);
    if (voice) {
      this.utterance.voice = voice;
    }

    // Configure utterance
    this.utterance.rate = rate;
    this.utterance.pitch = this.pitch;
    this.utterance.volume = this.volume;

    // Event handlers
    this.utterance.onstart = () => {
      this.isSpeaking = true;
      console.log('Speech started');
      this.onStart?.();
    };

    this.utterance.onend = () => {
      this.isSpeaking = false;
      console.log('Speech ended');
      this.onEnd?.();
    };

    this.utterance.onerror = (event) => {
      console.error('Speech synthesis error:', event.error);
      this.isSpeaking = false;
      this.onError?.(event.error);
    };

    // Start speaking
    this.synthesis.speak(this.utterance);
  }

  /**
   * Stop speaking
   */
  stop() {
    if (this.synthesis) {
      this.synthesis.cancel();
    }
    this.isSpeaking = false;
  }

  /**
   * Pause speaking
   */
  pause() {
    if (this.isSpeaking && this.synthesis) {
      this.synthesis.pause();
    }
  }

  /**
   * Resume speaking
   */
  resume() {
    if (this.synthesis && this.synthesis.paused) {
      this.synthesis.resume();
    }
  }

  /**
   * Cancel current speech
   */
  cancel() {
    if (this.synthesis) {
      this.synthesis.cancel();
    }
    this.isSpeaking = false;
  }

  /**
   * Check if currently speaking
   * @returns {boolean}
   */
  getIsSpeaking() {
    return this.isSpeaking || (this.synthesis?.speaking ?? false);
  }

  /**
   * Get available voices count
   * @returns {number}
   */
  getVoiceCount() {
    return this.availableVoices.length;
  }

  /**
   * Set speech rate
   * @param {number} rate - Rate (0.1-10)
   */
  setRate(rate) {
    this.rate = Math.max(0.1, Math.min(10, rate));
  }

  /**
   * Set speech pitch
   * @param {number} pitch - Pitch (0-2)
   */
  setPitch(pitch) {
    this.pitch = Math.max(0, Math.min(2, pitch));
  }

  /**
   * Set speech volume
   * @param {number} volume - Volume (0-1)
   */
  setVolume(volume) {
    this.volume = Math.max(0, Math.min(1, volume));
  }

  /**
   * Check if speech synthesis is supported
   * @returns {boolean}
   */
  static isSupported() {
    return 'speechSynthesis' in window;
  }

  /**
   * Get supported languages
   * @returns {string[]}
   */
  getSupportedLanguages() {
    const langs = new Set();
    this.availableVoices.forEach(voice => {
      const lang = voice.lang.split('-')[0];
      langs.add(lang);
    });
    return Array.from(langs);
  }

  /**
   * Check if service is available
   * @returns {boolean}
   */
  isAvailable() {
    return !!this.synthesis;
  }

  /**
   * Clean up resources
   */
  destroy() {
    this.cancel();
    // Remove event listener to prevent calls on destroyed instance
    if (this.synthesis && this._voicesChangedBound) {
      this.synthesis.onvoiceschanged = null;
      this._voicesChangedBound = null;
    }
    // Don't nullify synthesis - keep it usable across HMR
    // Only clear the voice list
    this.availableVoices = [];
  }
}

// Export singleton instance
export const textToSpeech = new TextToSpeechService();
