import React, { useState, useRef, useEffect } from 'react';

export function LanguageToggle({ currentLanguage, onLanguageChange }) {
  const [showDropdown, setShowDropdown] = useState(false);
  const dropdownRef = useRef(null);

  const languages = [
    { code: 'en', name: 'English', native: 'English' },
    { code: 'ta', name: 'Tamil', native: 'தமிழ்' },
    { code: 'te', name: 'Telugu', native: 'తెలుగు' },
    { code: 'kn', name: 'Kannada', native: 'ಕನ್ನಡ' },
    { code: 'ml', name: 'Malayalam', native: 'മലയാളം' },
    { code: 'hi', name: 'Hindi', native: 'हिंदी' },
    { code: 'mr', name: 'Marathi', native: 'मराठी' },
    { code: 'gu', name: 'Gujarati', native: 'ગુજરાતી' },
    { code: 'bn', name: 'Bengali', native: 'বাংলা' },
    { code: 'pa', name: 'Punjabi', native: 'ਪੰਜਾਬੀ' },
    { code: 'ur', name: 'Urdu', native: 'اردو' },
    { code: 'fr', name: 'French', native: 'Français' },
    { code: 'es', name: 'Spanish', native: 'Español' },
    { code: 'de', name: 'German', native: 'Deutsch' },
    { code: 'it', name: 'Italian', native: 'Italiano' },
    { code: 'pt', name: 'Portuguese', native: 'Português' },
    { code: 'ru', name: 'Russian', native: 'Русский' },
    { code: 'zh', name: 'Chinese', native: '中文' },
    { code: 'ja', name: 'Japanese', native: '日本語' },
    { code: 'ko', name: 'Korean', native: '한국어' },
    { code: 'ar', name: 'Arabic', native: 'العربية' },
    { code: 'th', name: 'Thai', native: 'ไทย' },
    { code: 'vi', name: 'Vietnamese', native: 'Tiếng Việt' },
    { code: 'id', name: 'Indonesian', native: 'Bahasa Indonesia' },
  ];

  const currentLang = languages.find(l => l.code === currentLanguage) || languages[0];

  useEffect(() => {
    function handleClickOutside(event) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setShowDropdown(false);
      }
    }

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleSelect = (langCode) => {
    onLanguageChange(langCode);
    setShowDropdown(false);
  };

  return (
    <div className="language-toggle" ref={dropdownRef}>
      <button 
        className="language-button"
        onClick={() => setShowDropdown(!showDropdown)}
        title="Select language"
      >
        <span className="language-flag">🌐</span>
        <span className="language-name">{currentLang.native}</span>
        <span className="dropdown-icon">▼</span>
      </button>

      {showDropdown && (
        <div className="language-dropdown">
          <div className="language-category">
            <h4>Indian Languages</h4>
            {languages.filter(l => ['ta', 'te', 'kn', 'ml', 'hi', 'mr', 'gu', 'bn', 'pa', 'ur'].includes(l.code)).map(lang => (
              <button
                key={lang.code}
                className={`language-option ${currentLanguage === lang.code ? 'active' : ''}`}
                onClick={() => handleSelect(lang.code)}
              >
                <span className="lang-native">{lang.native}</span>
                <span className="lang-name">{lang.name}</span>
              </button>
            ))}
          </div>

          <div className="language-category">
            <h4>European Languages</h4>
            {languages.filter(l => ['en', 'fr', 'es', 'de', 'it', 'pt', 'ru'].includes(l.code)).map(lang => (
              <button
                key={lang.code}
                className={`language-option ${currentLanguage === lang.code ? 'active' : ''}`}
                onClick={() => handleSelect(lang.code)}
              >
                <span className="lang-native">{lang.native}</span>
                <span className="lang-name">{lang.name}</span>
              </button>
            ))}
          </div>

          <div className="language-category">
            <h4>Asian Languages</h4>
            {languages.filter(l => ['zh', 'ja', 'ko', 'th', 'vi', 'id', 'ar'].includes(l.code)).map(lang => (
              <button
                key={lang.code}
                className={`language-option ${currentLanguage === lang.code ? 'active' : ''}`}
                onClick={() => handleSelect(lang.code)}
              >
                <span className="lang-native">{lang.native}</span>
                <span className="lang-name">{lang.name}</span>
              </button>
            ))}
          </div>
        </div>
      )}

      <style jsx>{`
        .language-toggle {
          position: relative;
          display: inline-block;
        }

        .language-button {
          display: flex;
          align-items: center;
          gap: 8px;
          padding: 8px 12px;
          background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
          color: white;
          border: none;
          border-radius: 8px;
          cursor: pointer;
          font-size: 14px;
          font-weight: 600;
          transition: all 0.3s ease;
          box-shadow: 0 2px 8px rgba(102, 126, 234, 0.3);
        }

        .language-button:hover {
          transform: translateY(-2px);
          box-shadow: 0 4px 12px rgba(102, 126, 234, 0.4);
        }

        .language-flag {
          font-size: 18px;
        }

        .language-name {
          min-width: 80px;
          text-align: left;
        }

        .dropdown-icon {
          font-size: 12px;
          transition: transform 0.3s ease;
        }

        .language-button[aria-expanded="true"] .dropdown-icon {
          transform: rotate(180deg);
        }

        .language-dropdown {
          position: absolute;
          top: 100%;
          left: 0;
          margin-top: 8px;
          background: white;
          border: 1px solid #e0e0e0;
          border-radius: 12px;
          box-shadow: 0 8px 24px rgba(0, 0, 0, 0.15);
          z-index: 1000;
          max-height: 400px;
          overflow-y: auto;
          min-width: 280px;
        }

        .language-category {
          padding: 12px 0;
          border-bottom: 1px solid #f0f0f0;
        }

        .language-category:last-child {
          border-bottom: none;
        }

        .language-category h4 {
          margin: 0;
          padding: 8px 16px;
          font-size: 12px;
          font-weight: 700;
          color: #999;
          text-transform: uppercase;
          letter-spacing: 0.5px;
        }

        .language-option {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 10px 16px;
          background: transparent;
          border: none;
          cursor: pointer;
          font-size: 14px;
          text-align: left;
          transition: background-color 0.2s ease;
          width: 100%;
        }

        .language-option:hover {
          background-color: #f5f5f5;
        }

        .language-option.active {
          background-color: #f0e6ff;
          color: #667eea;
          font-weight: 600;
        }

        .lang-native {
          font-weight: 600;
          margin-right: 8px;
          min-width: 60px;
        }

        .lang-name {
          color: #666;
          font-size: 13px;
        }

        .language-option.active .lang-name {
          color: #667eea;
        }
      `}</style>
    </div>
  );
}
