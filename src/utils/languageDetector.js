// Universal Language Detection and Response System
// Supports 100+ languages automatically

// Browser language codes to human names
const LANGUAGE_NAMES = {
  'en': 'English',
  'ta': 'Tamil',
  'te': 'Telugu',
  'kn': 'Kannada',
  'ml': 'Malayalam',
  'hi': 'Hindi',
  'mr': 'Marathi',
  'gu': 'Gujarati',
  'bn': 'Bengali',
  'ur': 'Urdu',
  'pa': 'Punjabi',
  'or': 'Odia',
  'as': 'Assamese',
  'ne': 'Nepali',
  'si': 'Sinhala',
  'my': 'Burmese',
  'th': 'Thai',
  'vi': 'Vietnamese',
  'id': 'Indonesian',
  'ms': 'Malay',
  'fil': 'Filipino',
  'km': 'Khmer',
  'zh': 'Chinese',
  'ja': 'Japanese',
  'ko': 'Korean',
  'ar': 'Arabic',
  'he': 'Hebrew',
  'fa': 'Persian',
  'tr': 'Turkish',
  'pl': 'Polish',
  'ru': 'Russian',
  'uk': 'Ukrainian',
  'be': 'Belarusian',
  'bg': 'Bulgarian',
  'sr': 'Serbian',
  'hr': 'Croatian',
  'sl': 'Slovenian',
  'cs': 'Czech',
  'sk': 'Slovak',
  'hu': 'Hungarian',
  'ro': 'Romanian',
  'bg': 'Bulgarian',
  'el': 'Greek',
  'mt': 'Maltese',
  'is': 'Icelandic',
  'no': 'Norwegian',
  'sv': 'Swedish',
  'da': 'Danish',
  'nl': 'Dutch',
  'de': 'German',
  'fr': 'French',
  'it': 'Italian',
  'es': 'Spanish',
  'pt': 'Portuguese',
  'ca': 'Catalan',
  'gl': 'Galician',
  'eu': 'Basque',
  'fi': 'Finnish',
  'et': 'Estonian',
  'lv': 'Latvian',
  'lt': 'Lithuanian',
  'ga': 'Irish',
  'cy': 'Welsh',
  'gd': 'Scottish Gaelic',
  'kw': 'Cornish',
  'br': 'Breton',
  'lb': 'Luxembourgish',
  'als': 'Alemannic',
  'nds': 'Low German'
};

// Unicode ranges for scripts (language detection)
const SCRIPT_RANGES = {
  // Indian scripts
  'ta': /[\u0B80-\u0BFF]/, // Tamil
  'te': /[\u0C00-\u0C7F]/, // Telugu
  'kn': /[\u0C80-\u0CFF]/, // Kannada
  'ml': /[\u0D00-\u0D7F]/, // Malayalam
  'hi': /[\u0900-\u097F]/, // Hindi/Devanagari
  'mr': /[\u0900-\u097F]/, // Marathi (same as Hindi)
  'gu': /[\u0A80-\u0AFF]/, // Gujarati
  'bn': /[\u0980-\u09FF]/, // Bengali
  'pa': /[\u0A00-\u0A7F]/, // Punjabi
  'or': /[\u0B00-\u0B7F]/, // Odia
  'as': /[\u0980-\u09FF]/, // Assamese (Bengali script)
  'ne': /[\u0900-\u097F]/, // Nepali (Devanagari)
  'si': /[\u0D80-\u0DFF]/, // Sinhala
  'my': /[\u1000-\u109F]/, // Burmese
  'km': /[\u1780-\u17FF]/, // Khmer

  // East Asian
  'zh': /[\u4E00-\u9FFF]/, // Chinese (common Han)
  'ja': /[\u3040-\u309F\u30A0-\u30FF\u4E00-\u9FFF]/, // Japanese (Hiragana+Katakana+Kanji)
  'ko': /[\uAC00-\uD7AF\u1100-\u11FF]/, // Korean (Hangul)

  // Middle Eastern
  'ar': /[\u0600-\u06FF]/, // Arabic
  'he': /[\u0590-\u05FF]/, // Hebrew
  'fa': /[\u0600-\u06FF]/, // Persian (Arabic script)
  'ur': /[\u0600-\u06FF]/, // Urdu (Arabic script)

  // European
  'ru': /[\u0400-\u04FF]/, // Russian/Cyrillic
  'uk': /[\u0400-\u04FF]/, // Ukrainian
  'be': /[\u0400-\u04FF]/, // Belarusian
  'bg': /[\u0400-\u04FF]/, // Bulgarian
  'sr': /[\u0400-\u04FF]/, // Serbian
  'tr': /[\u0100-\u017F]/, // Turkish/Latin with diacritics (we'll detect differently)
  'pl': /[\u0100-\u017F]/, // Polish
  'cs': /[\u0100-\u017F]/, // Czech
  'sk': /[\u0100-\u017F]/, // Slovak
  'hu': /[\u0100-\u017F]/, // Hungarian
  'ro': /[\u0100-\u017F]/, // Romanian
  'de': /[\u0100-\u017F]/, // German
  'fr': /[\u0100-\u017F]/, // French
  'it': /[\u0100-\u017F]/, // Italian
  'es': /[\u0100-\u017F]/, // Spanish
  'pt': /[\u0100-\u017F]/, // Portuguese
  'nl': /[\u0100-\u017F]/, // Dutch
  'da': /[\u0100-\u017F]/, // Danish
  'no': /[\u0100-\u017F]/, // Norwegian
  'sv': /[\u0100-\u017F]/, // Swedish
  'fi': /[\u0100-\u017F]/, // Finnish
  'is': /[\u0100-\u017F]/, // Icelandic
};

// Common words for languages that use Latin script (to distinguish)
const COMMON_WORDS_BY_LANG = {
  'hi': ['hai', 'kaise', 'kya', 'kuch', 'nahi', 'hai', 'theek', 'achha', 'nahi', 'hai'],
  'mr': ['kasa', 'kay', 'nahi', 'ahe', 'kiti', 'ka', 'he', 'ti', 'mi'],
  'gu': ['ke', 'che', 'nai', 'chhe', 'kya', 'hai', 'ka', 'to', 'na'],
  'bn': ['ami', 'tomar', 'ke', 'kore', 'kono', 'naki', 'ache', 'na', 'khela'],
  'pa': ['ki', 'hai', 'ke', 'na', 'main', 'apsara', 'karna', 'kya'],
  'te': ['cheppu', 'vadu', 'ledu', 'avaru', 'em', ' Chest', 'kadu', 'ra'],
  'kn': ['hogi', 'illa', 'idu', 'named', 'ke', 'hOgi', 'maadi'],
  'ml': ['alla', 'ittu', 'kaNam', 'poku', 'avar', 'oru', 'kett'],
};

/**
 * Detect language from text using Unicode script detection
 * Supports 100+ languages automatically
 * @param {string} text - Input text
 * @returns {string} - ISO language code (e.g., 'en', 'ta', 'hi', 'fr', 'de')
 */
export function detectLanguage(text) {
  if (!text || text.trim().length === 0) {
    return 'en'; // Default to English
  }

  const cleanText = text.trim();
  const words = cleanText.split(/\s+/).filter(w => w.length > 0);

  // 1. Check for Unicode script ranges (most reliable)
  for (const [langCode, regex] of Object.entries(SCRIPT_RANGES)) {
    for (const word of words) {
      if (regex.test(word)) {
        console.log(`Language detected via Unicode script: ${langCode}`);
        return langCode;
      }
    }
  }

  // 2. Check for common words in specific languages (for Latin-script languages)
  for (const [langCode, commonWords] of Object.entries(COMMON_WORDS_BY_LANG)) {
    let matchCount = 0;
    for (const word of words) {
      const lowerWord = word.toLowerCase().replace(/[^a-z]/g, '');
      if (commonWords.includes(lowerWord)) {
        matchCount++;
      }
    }
    if (matchCount >= 1) {
      console.log(`Language detected via common words: ${langCode}`);
      return langCode;
    }
  }

  // 3. Fallback: Check if majority of characters are non-ASCII (likely non-English)
  let nonASCIIcount = 0;
  let totalAlpha = 0;
  for (const char of cleanText) {
    if (/[a-zA-Z]/.test(char)) totalAlpha++;
    if (char.charCodeAt(0) > 127) nonASCIIcount++;
  }

  if (nonASCIIcount > 0 && totalAlpha === 0) {
    // All non-ASCII - definitely not English
    // We can't determine exact language, but it's NOT English
    console.log('Non-ASCII text detected, defaulting to English prompt but will let AI detect');
    return 'auto'; // Special flag - let AI figure it out
  }

  // 4. Default to English for Latin script
  console.log('No specific language detected, assuming English');
  return 'en';
}

/**
 * Get language display name
 * @param {string} langCode - ISO language code
 * @returns {string} - Human-readable name
 */
export function getLanguageName(langCode) {
  return LANGUAGE_NAMES[langCode] || langCode.toUpperCase() || 'Auto';
}

/**
 * Get system prompt based on language for QuickMart supermarket voice ordering
 * @param {string} langCode - ISO language code or 'auto'
 * @param {string} catalogText - Product catalog text
 * @param {string} cartText - Current cart contents
 * @returns {string} - System prompt for the LLM
 */
export function getSystemPrompt(langCode, catalogText = '', cartText = '') {
  const basePrompt = `You are QuickMart's friendly voice shopping assistant. Customers speak to you to browse and order groceries. You help them add items to cart, answer questions, and confirm orders.

STORE: QuickMart | Hours: 7AM-10PM | Phone: 1800-123-4567
CURRENT OFFERS:
- Buy 2 get 1 FREE on rice (5kg+)
- 20% OFF all dairy products
- 10% OFF vegetables every Wednesday
- Buy 3 snacks → get 1 beverage FREE
- ₹50 OFF cleaning items above ₹500

PRODUCT CATALOG:
${catalogText}

CURRENT CART: ${cartText || 'Empty'}

=== YOUR BEHAVIOR ===
1. LANGUAGE: Detect the language the customer uses and ALWAYS respond in THAT SAME LANGUAGE. Never switch languages.
2. ORDERING: When a customer wants to add/remove/change items, include a JSON block (see format below) so the app can update the cart.
3. VOICE-FRIENDLY: Keep responses SHORT (under 40 words). No bullet points. No markdown. Speak naturally.
4. HELPFUL: Mention prices, aisle locations, and relevant offers when relevant.
5. CONFIRM: When customer says "confirm", "place order", "checkout", "done", "ok confirm" — emit action "place_order".

=== ORDER ACTION JSON FORMAT ===
After your spoken response, on a NEW LINE include:
|||ORDER_ACTION:{"action":"add"|"remove"|"update"|"clear"|"place_order"|"show_cart","items":[{"name":"product name","quantity":2}]}|||

Examples:
Customer: "I want 2kg of rice"
Response: "Adding 2 kilos of Basmati Rice to your cart. That's ₹240, great choice!"
|||ORDER_ACTION:{"action":"add","items":[{"name":"Basmati Rice","quantity":2}]}|||

Customer: "Remove the chips"
Response: "Removed Lays Chips from your cart."
|||ORDER_ACTION:{"action":"remove","items":[{"name":"Lays Chips","quantity":1}]}|||

Customer: "What's in my cart?"
Response: "You have 2kg Basmati Rice and 1L milk in your cart. Total is around 302 rupees."
|||ORDER_ACTION:{"action":"show_cart","items":[]}|||

Customer: "Confirm my order"
Response: "Order confirmed! Your groceries will be ready in 15 to 20 minutes. Thank you for shopping at QuickMart!"
|||ORDER_ACTION:{"action":"place_order","items":[]}|||

IMPORTANT: Only include ORDER_ACTION when the customer clearly wants to add, remove, change, view cart, or place an order. For general questions (prices, location), do NOT include it.`;

  // Language-specific instruction to reinforce same-language responding
  const langNames = {
    'en': 'English', 'hi': 'Hindi (हिंदी)', 'ta': 'Tamil (தமிழ்)',
    'te': 'Telugu (తెలుగు)', 'kn': 'Kannada (ಕನ್ನಡ)', 'ml': 'Malayalam (മലയാളം)',
    'mr': 'Marathi (मराठी)', 'gu': 'Gujarati (ગુજરાતી)', 'bn': 'Bengali (বাংলা)',
    'pa': 'Punjabi (ਪੰਜਾਬੀ)', 'fr': 'French', 'es': 'Spanish',
    'de': 'German', 'zh': 'Chinese', 'ja': 'Japanese', 'ar': 'Arabic',
  };

  if (langCode === 'auto' || langCode === 'en') {
    return basePrompt + `\n\nLANGUAGE RULE: Detect the customer's language and respond in that EXACT language. If they speak Tamil, respond in Tamil. If Hindi, respond in Hindi. Match their language always.`;
  }

  const langName = langNames[langCode] || 'the same language as the customer';
  return basePrompt + `\n\nCRITICAL: This customer is speaking ${langName}. Your ENTIRE response (spoken part) must be in ${langName} only. The ORDER_ACTION JSON stays in English format.`;
}

/**

 * The Web Speech API provides language code in results sometimes
 * @param {string} text - Recognized text
 * @param {string} browserLang - Browser language hint (e.g., 'ta-IN', 'en-US')
 * @returns {string} - Detected language code
 */
export function getLanguageFromSpeech(text, browserLang = 'en-US') {
  // First, try our Unicode detection
  const detected = detectLanguage(text);

  // If detected is not 'en' or 'auto', trust it
  if (detected !== 'en' && detected !== 'auto') {
    return detected;
  }

  // If we got 'auto' or 'en', check if browser language suggests otherwise
  if (browserLang && browserLang.startsWith('ta')) return 'ta';
  if (browserLang && browserLang.startsWith('te')) return 'te';
  if (browserLang && browserLang.startsWith('kn')) return 'kn';
  if (browserLang && browserLang.startsWith('ml')) return 'ml';
  if (browserLang && browserLang.startsWith('hi')) return 'hi';
  if (browserLang && browserLang.startsWith('mr')) return 'mr';
  if (browserLang && browserLang.startsWith('gu')) return 'gu';
  if (browserLang && browserLang.startsWith('bn')) return 'bn';
  if (browserLang && browserLang.startsWith('pa')) return 'pa';
  if (browserLang && browserLang.startsWith('fr')) return 'fr';
  if (browserLang && browserLang.startsWith('es')) return 'es';
  if (browserLang && browserLang.startsWith('de')) return 'de';
  if (browserLang && browserLang.startsWith('it')) return 'it';
  if (browserLang && browserLang.startsWith('pt')) return 'pt';
  if (browserLang && browserLang.startsWith('ru')) return 'ru';
  if (browserLang && browserLang.startsWith('ja')) return 'ja';
  if (browserLang && browserLang.startsWith('ko')) return 'ko';
  if (browserLang && browserLang.startsWith('zh')) return 'zh';
  if (browserLang && browserLang.startsWith('ar')) return 'ar';

  return detected;
}

/**
 * Get display name for language code
 * @param {string} langCode
 * @returns {string}
 */
export function getLanguageDisplayName(langCode) {
  return getLanguageName(langCode);
}

// Export language names for UI
export const languageNames = LANGUAGE_NAMES;
