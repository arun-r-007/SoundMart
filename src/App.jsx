import { useState, useEffect, useRef, useCallback } from 'react';
import { speechRecognition } from './services/speechRecognition.js';
import { llmService } from './services/llmService.js';
import { orderService } from './services/orderService.js';
import { detectLanguage } from './utils/languageDetector.js';
import { getSystemPrompt } from './utils/languageDetector.js';
import { getCatalogText, CATEGORIES, PRODUCTS } from './data/products.js';

// Parse ORDER_ACTION from AI response
function parseOrderAction(text) {
  const match = text.match(/\|\|\|ORDER_ACTION:(.*?)\|\|\|/s);
  if (!match) return null;
  try {
    return JSON.parse(match[1]);
  } catch {
    return null;
  }
}

// Strip the ORDER_ACTION block from the spoken text
function cleanResponseText(text) {
  return text.replace(/\|\|\|ORDER_ACTION:.*?\|\|\|/gs, '').trim();
}

const LANG_TABS = [
  { code: 'auto', label: '🌐 Auto', speechLang: 'en-US' },
  { code: 'en', label: '🇬🇧 EN', speechLang: 'en-US' },
  { code: 'hi', label: '🇮🇳 HI', speechLang: 'hi-IN' },
  { code: 'ta', label: '🇮🇳 TA', speechLang: 'ta-IN' },
  { code: 'te', label: '🇮🇳 TE', speechLang: 'te-IN' },
  { code: 'ml', label: '🇮🇳 ML', speechLang: 'ml-IN' },
  { code: 'kn', label: '🇮🇳 KN', speechLang: 'kn-IN' },
  { code: 'fr', label: '🇫🇷 FR', speechLang: 'fr-FR' },
  { code: 'ar', label: '🇸🇦 AR', speechLang: 'ar-SA' },
];

export default function App() {
  // ── State ───────────────────────────────────────────────────
  const [messages, setMessages] = useState([]);
  const [isListening, setIsListening] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [isThinking, setIsThinking] = useState(false);
  const [interim, setInterim] = useState('');
  const [langCode, setLangCode] = useState('auto');
  const [error, setError] = useState('');
  const [cart, setCart] = useState([]);
  const [cartOpen, setCartOpen] = useState(false);
  const [orderConfirmed, setOrderConfirmed] = useState(null);
  const [activeCategory, setActiveCategory] = useState('all');
  const [micPulse, setMicPulse] = useState(false);
  const [alwaysListen, setAlwaysListen] = useState(true);
  const [hasGreeted, setHasGreeted] = useState(false);

  const chatRef = useRef(null);
  const synthRef = useRef(null);
  const isProcessingRef = useRef(false);
  const alwaysListenRef = useRef(alwaysListen);
  alwaysListenRef.current = alwaysListen;

  // ── Cart sync ────────────────────────────────────────────────
  useEffect(() => {
    orderService.onCartChange = (newCart) => setCart(newCart);
  }, []);

  // ── Scroll to bottom ─────────────────────────────────────────
  useEffect(() => {
    if (chatRef.current) {
      chatRef.current.scrollTop = chatRef.current.scrollHeight;
    }
  }, [messages, interim]);

  // ── Text-to-Speech ───────────────────────────────────────────
  const speak = useCallback((text, langForTTS = 'en-US') => {
    return new Promise((resolve) => {
      // If AI returns empty text, immediately restart mic
      if (!text) {
        if (alwaysListenRef.current) setTimeout(() => startListening(), 300);
        return resolve();
      }

      // Only cancel if actively speaking to prevent canceling the new utterance in Chrome
      if (window.speechSynthesis.speaking) {
        window.speechSynthesis.cancel();
      }

      const utt = new SpeechSynthesisUtterance(text);
      utt.lang = langForTTS;
      utt.rate = 1.0;
      utt.pitch = 1.0;
      utt.volume = 1.0;

      // Notice: We specifically DO NOT set utt.voice = ... anymore. 
      // Manually setting voices often picks unloaded/corrupt system voices. 
      // Letting the browser default to its native lang-matched voice is 100x more stable.

      let isFinished = false;
      const finish = () => {
        if (isFinished) return;
        isFinished = true;
        setIsSpeaking(false);
        if (alwaysListenRef.current) setTimeout(() => startListening(), 300);
        resolve();
      };

      // Force finish if the browser TTS engine silently dies
      const watchdog = setTimeout(() => {
        console.warn("Fallback: TTS engine hang detected, forcing resume.");
        window.speechSynthesis.cancel();
        finish();
      }, Math.max(8000, text.length * 100)); // Dynamic timeout based on text length

      utt.onstart = () => {
        setIsSpeaking(true);
        speechRecognition.stop();
      };
      utt.onend = () => {
        clearTimeout(watchdog);
        finish();
      };
      utt.onerror = () => {
        clearTimeout(watchdog);
        finish();
      };

      // Anti-Garbage-Collection hack (attach to global window object)
      window._latestSpeechUtt = utt; 
      synthRef.current = utt;

      // Important: setTimeout prevents race conditions in Web Speech API
      setTimeout(() => {
        window.speechSynthesis.speak(utt);
      }, 50);
    });
  }, []);

  // ── Process order action from AI response ────────────────────
  const processOrderAction = useCallback((action) => {
    if (!action) return;
    const { action: type, items } = action;

    switch (type) {
      case 'add':
        items?.forEach(item => {
          const result = orderService.addItem(item.name, item.quantity || 1);
          if (result.success) setCart([...orderService.getCart()]);
        });
        break;
      case 'remove':
        items?.forEach(item => {
          orderService.removeItem(item.name);
        });
        setCart([...orderService.getCart()]);
        break;
      case 'update':
        items?.forEach(item => {
          orderService.updateQuantity(item.name, item.quantity);
        });
        setCart([...orderService.getCart()]);
        break;
      case 'clear':
        orderService.clearCart();
        setCart([]);
        break;
      case 'show_cart':
        setCartOpen(true);
        break;
      case 'place_order':
        const result = orderService.placeOrder();
        if (result.success) {
          setOrderConfirmed(result.order);
          setCart([]);
        }
        break;
    }
  }, []);

  // ── Handle voice input ───────────────────────────────────────
  const handleVoiceInput = useCallback(async (text) => {
    if (!text.trim() || isProcessingRef.current) return;
    isProcessingRef.current = true;

    // Stop listening while thinking
    speechRecognition.stop();

    const userMsg = { role: 'user', text, timestamp: new Date() };
    setMessages(prev => [...prev, userMsg]);
    setInterim('');
    setIsThinking(true);

    try {
      const detectedLang = langCode === 'auto' ? detectLanguage(text) : langCode;
      const cartText = orderService.getCartText();
      const catalogText = getCatalogText();
      const systemPrompt = getSystemPrompt(detectedLang, catalogText, cartText);

      // Determine the best TTS voice based on the dynamically detected language
      const speechTab = LANG_TABS.find(t => t.code === detectedLang) ||
                        LANG_TABS.find(t => t.code === 'en'); // Fallback to EN

      const response = await llmService.sendMessage(text, systemPrompt);

      // Parse and clean
      const orderAction = parseOrderAction(response);
      const spokenText = cleanResponseText(response);

      // Update cart
      if (orderAction) processOrderAction(orderAction);

      // Add AI message
      const aiMsg = { role: 'assistant', text: spokenText, timestamp: new Date() };
      setMessages(prev => [...prev, aiMsg]);
      setIsThinking(false);

      // Speak in the detected language's native voice
      await speak(spokenText, speechTab.speechLang);

    } catch (err) {
      console.error(err);
      setError('Something went wrong. Please try again.');
      setIsThinking(false);
      if (alwaysListenRef.current) startListening();
    } finally {
      isProcessingRef.current = false;
    }
  }, [langCode, speak, processOrderAction]);

  // ── Start listening ─────────────────────────────────────────
  const startListening = useCallback(async () => {
    if (isProcessingRef.current || isSpeaking) return;

    const currentTab = LANG_TABS.find(t => t.code === langCode) || LANG_TABS[0];
    speechRecognition.setLanguage(currentTab.speechLang.split('-')[0]);

    speechRecognition.onResult = ({ interim: inter, final: fin, isFinal }) => {
      if (inter) setInterim(inter);
      if (isFinal && fin.trim()) {
        setInterim('');
        handleVoiceInput(fin.trim());
      }
    };

    speechRecognition.onStart = () => { setIsListening(true); setMicPulse(true); };
    speechRecognition.onEnd = () => {
      setIsListening(false);
      setMicPulse(false);
      // Auto-restart if always-on mode and not processing
      if (alwaysListenRef.current && !isProcessingRef.current) {
        setTimeout(() => startListening(), 200);
      }
    };
    speechRecognition.onError = (e) => {
      if (e !== 'no-speech' && e !== 'aborted') {
        setError(e);
      }
      setIsListening(false);
      setMicPulse(false);
      if (alwaysListenRef.current && !isProcessingRef.current) {
        setTimeout(() => startListening(), 500);
      }
    };

    await speechRecognition.start();
  }, [langCode, isSpeaking, handleVoiceInput]);

  // ── Initial greeting + always-listen ────────────────────────
  useEffect(() => {
    if (!hasGreeted) {
      setHasGreeted(true);
      const greeting = 'Welcome to QuickMart! I\'m your voice shopping assistant. What would you like to order today?';
      const greetMsg = { role: 'assistant', text: greeting, timestamp: new Date() };
      setMessages([greetMsg]);

      // Wait for voices to load then greet and start listening
      setTimeout(() => {
        speak(greeting, 'en-US').then(() => {
          if (alwaysListenRef.current) startListening();
        });
      }, 800);
    }
  }, [hasGreeted, speak, startListening]);

  // ── Language change ──────────────────────────────────────────
  const handleLangChange = (code) => {
    setLangCode(code);
    speechRecognition.stop();
    const tab = LANG_TABS.find(t => t.code === code) || LANG_TABS[0];
    speechRecognition.setLanguage(tab.speechLang.split('-')[0]);
    if (alwaysListen) setTimeout(() => startListening(), 300);
  };

  // ── Toggle always listen ────────────────────────────────────
  const toggleAlwaysListen = () => {
    const next = !alwaysListen;
    setAlwaysListen(next);
    alwaysListenRef.current = next;
    if (!next) {
      speechRecognition.stop();
    } else {
      startListening();
    }
  };

  // ── Checkout ────────────────────────────────────────────────
  const handleCheckout = () => {
    const result = orderService.placeOrder();
    if (result.success) {
      setOrderConfirmed(result.order);
      setCart([]);
      setCartOpen(false);
      speak('Your order has been confirmed! It will be ready in 15 to 20 minutes. Thank you for shopping at QuickMart!');
    }
  };

  // ── Render ──────────────────────────────────────────────────
  const cartTotal = orderService.getTotal();
  const cartCount = orderService.getItemCount();
  const filteredProducts = activeCategory === 'all'
    ? PRODUCTS
    : PRODUCTS.filter(p => p.category === activeCategory);

  return (
    <div className="app-root">
      {/* Background */}
      <div className="bg-gradient" />
      <div className="bg-grid" />

      {/* Header */}
      <header className="app-header">
        <div className="header-brand">
          <span className="brand-icon">🛒</span>
          <div>
            <h1 className="brand-name">QuickMart</h1>
            <p className="brand-tag">Voice Shopping Assistant</p>
          </div>
        </div>

        <div className="header-controls">
          {/* Always-listen toggle */}
          <button
            className={`listen-toggle ${alwaysListen ? 'active' : ''}`}
            onClick={toggleAlwaysListen}
            title={alwaysListen ? 'Always listening (click to pause)' : 'Click to enable always-listen'}
          >
            <span className={`listen-dot ${isListening ? 'pulse' : ''}`} />
            {alwaysListen ? 'Always Listening' : 'Paused'}
          </button>

          {/* Cart button */}
          <button className="cart-btn" onClick={() => setCartOpen(true)}>
            🛒 Cart
            {cartCount > 0 && <span className="cart-badge">{cartCount}</span>}
          </button>
        </div>
      </header>

      {/* Language selector */}
      <div className="lang-bar">
        {LANG_TABS.map(tab => (
          <button
            key={tab.code}
            className={`lang-btn ${langCode === tab.code ? 'active' : ''}`}
            onClick={() => handleLangChange(tab.code)}
          >
            {tab.label}
          </button>
        ))}
      </div>

      <main className="app-main">
        {/* Left: Chat + Mic */}
        <div className="chat-section">
          {/* Mic button */}
          <div className="mic-area">
            <button
              className={`mic-btn ${isListening ? 'listening' : ''} ${isSpeaking ? 'speaking' : ''} ${isThinking ? 'thinking' : ''}`}
              onClick={isListening ? () => speechRecognition.stop() : startListening}
              title={isListening ? 'Click to stop' : 'Click to speak'}
            >
              <span className="mic-icon">
                {isSpeaking ? '🔊' : isThinking ? '🤔' : isListening ? '🎙️' : '🎤'}
              </span>
              {isListening && (
                <div className="mic-rings">
                  <div className="ring ring1" />
                  <div className="ring ring2" />
                  <div className="ring ring3" />
                </div>
              )}
            </button>
            <p className="mic-status">
              {isSpeaking ? '🔊 Speaking...' :
               isThinking ? '🤔 Thinking...' :
               isListening ? '🎙️ Listening...' :
               '🎤 Tap to speak'}
            </p>
            {interim && (
              <div className="interim-text">"{interim}"</div>
            )}
          </div>

          {/* Error */}
          {error && (
            <div className="error-banner">
              ⚠️ {error}
              <button onClick={() => setError('')}>×</button>
            </div>
          )}

          {/* Chat history */}
          <div className="chat-history" ref={chatRef}>
            {messages.map((msg, i) => (
              <div key={i} className={`msg ${msg.role}`}>
                {msg.role === 'assistant' && (
                  <div className="msg-avatar">🛒</div>
                )}
                <div className="msg-bubble">
                  <p>{msg.text}</p>
                  <span className="msg-time">
                    {msg.timestamp?.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                  </span>
                </div>
              </div>
            ))}
            {isThinking && (
              <div className="msg assistant">
                <div className="msg-avatar">🛒</div>
                <div className="msg-bubble thinking-bubble">
                  <span className="dot" /><span className="dot" /><span className="dot" />
                </div>
              </div>
            )}
          </div>

          {/* Quick commands */}
          <div className="quick-cmds">
            {['Show my cart', 'Today\'s offers', 'I want milk', 'Confirm order'].map(cmd => (
              <button key={cmd} className="quick-btn" onClick={() => handleVoiceInput(cmd)}>
                {cmd}
              </button>
            ))}
          </div>
        </div>

        {/* Right: Product Grid */}
        <div className="product-section">
          <h2 className="section-title">🛍️ Browse Products</h2>

          {/* Category filter */}
          <div className="cat-bar">
            {CATEGORIES.map(cat => (
              <button
                key={cat.id}
                className={`cat-btn ${activeCategory === cat.id ? 'active' : ''}`}
                onClick={() => setActiveCategory(cat.id)}
              >
                {cat.emoji} {cat.label}
              </button>
            ))}
          </div>

          {/* Products */}
          <div className="product-grid">
            {filteredProducts.map(product => (
              <div key={product.id} className="product-card">
                <div className="product-emoji">{product.emoji}</div>
                <div className="product-info">
                  <p className="product-name">{product.name}</p>
                  <p className="product-meta">₹{product.price} / {product.unit}</p>
                  <p className="product-aisle">Aisle {product.aisle}</p>
                </div>
                <button
                  className="add-to-cart-btn"
                  onClick={() => {
                    orderService.addItem(product.id, 1);
                    setCart([...orderService.getCart()]);
                    speak(`Added ${product.name} to your cart.`);
                  }}
                >
                  + Add
                </button>
              </div>
            ))}
          </div>
        </div>
      </main>

      {/* Cart Drawer */}
      {cartOpen && (
        <div className="cart-overlay" onClick={() => setCartOpen(false)}>
          <div className="cart-drawer" onClick={e => e.stopPropagation()}>
            <div className="cart-header">
              <h2>🛒 Your Cart</h2>
              <button className="close-btn" onClick={() => setCartOpen(false)}>×</button>
            </div>

            {cart.length === 0 ? (
              <div className="cart-empty">
                <p>🛒 Cart is empty</p>
                <p>Start speaking to add items!</p>
              </div>
            ) : (
              <>
                <div className="cart-items">
                  {cart.map(({ product, quantity }) => (
                    <div key={product.id} className="cart-item">
                      <span className="cart-item-emoji">{product.emoji}</span>
                      <div className="cart-item-info">
                        <p className="cart-item-name">{product.name}</p>
                        <p className="cart-item-price">₹{product.price} × {quantity} = ₹{product.price * quantity}</p>
                      </div>
                      <div className="cart-item-qty">
                        <button onClick={() => {
                          orderService.updateQuantity(product.id, quantity - 1);
                          setCart([...orderService.getCart()]);
                        }}>−</button>
                        <span>{quantity}</span>
                        <button onClick={() => {
                          orderService.updateQuantity(product.id, quantity + 1);
                          setCart([...orderService.getCart()]);
                        }}>+</button>
                      </div>
                      <button className="remove-btn" onClick={() => {
                        orderService.removeItem(product.id);
                        setCart([...orderService.getCart()]);
                      }}>🗑️</button>
                    </div>
                  ))}
                </div>

                <div className="cart-summary">
                  <div className="summary-row">
                    <span>Subtotal</span>
                    <span>₹{orderService.getSubtotal()}</span>
                  </div>
                  <div className="summary-row">
                    <span>GST (5%)</span>
                    <span>₹{orderService.getGST()}</span>
                  </div>
                  <div className="summary-row total">
                    <span>Total</span>
                    <span>₹{cartTotal}</span>
                  </div>
                </div>

                <div className="cart-actions">
                  <button className="clear-cart-btn" onClick={() => {
                    orderService.clearCart();
                    setCart([]);
                  }}>Clear Cart</button>
                  <button className="checkout-btn" onClick={handleCheckout}>
                    ✅ Place Order
                  </button>
                </div>
              </>
            )}
          </div>
        </div>
      )}

      {/* Order Confirmation Modal */}
      {orderConfirmed && (
        <div className="order-overlay">
          <div className="order-modal">
            <div className="order-success-icon">✅</div>
            <h2>Order Confirmed!</h2>
            <p className="order-id">Order ID: <strong>{orderConfirmed.id}</strong></p>
            <p className="order-eta">Ready in: <strong>{orderConfirmed.eta}</strong></p>

            <div className="order-items">
              {orderConfirmed.items.map(({ product, quantity }) => (
                <div key={product.id} className="order-item">
                  <span>{product.emoji} {product.name} × {quantity}</span>
                  <span>₹{product.price * quantity}</span>
                </div>
              ))}
            </div>

            <div className="order-total">
              Total Paid: <strong>₹{orderConfirmed.total}</strong>
            </div>

            <p className="order-thanks">Thank you for shopping at QuickMart! 🛒</p>

            <button className="order-close-btn" onClick={() => setOrderConfirmed(null)}>
              Continue Shopping
            </button>
          </div>
        </div>
      )}

      {/* Footer */}
      <footer className="app-footer">
        QuickMart v2.0 · Always Listening · Powered by Claude 3.5 Sonnet · 
        <span className={`status-dot ${isListening ? 'green' : isSpeaking ? 'blue' : 'gray'}`} />
        {isListening ? ' Listening' : isSpeaking ? ' Speaking' : ' Ready'}
      </footer>
    </div>
  );
}
