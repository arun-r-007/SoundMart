import { useState } from 'react';
import { useVoiceAssistant } from './hooks/useVoiceAssistant.js';
import { Header } from './components/Header.jsx';
import { StatusIndicator } from './components/StatusIndicator.jsx';
import { VoiceButton } from './components/VoiceButton.jsx';
import { LanguageToggle } from './components/LanguageToggle.jsx';
import { TranscriptDisplay } from './components/TranscriptDisplay.jsx';
import { ResponseDisplay } from './components/ResponseDisplay.jsx';
import { ThinkingIndicator, ProcessingSteps } from './components/ThinkingIndicator.jsx';
import './index.css';

function App() {
  const [selectedLanguage, setSelectedLanguage] = useState('en');

  const {
    status,
    transcript,
    response,
    interimTranscript,
    language,
    conversationHistory,
    error,
    isApiConfigured,
    processing,
    listening,
    speaking,
    toggleListening,
    stopAll,
    startNewConversation,
    retryLast,
    setExplicitLanguage
  } = useVoiceAssistant(selectedLanguage);

  const canRetry = conversationHistory.length > 0;

  // Determine if we should show the "thinking" indicator
  const showThinking = processing && !response;

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-blue-50 to-purple-50">
      <Header />

      <main className="max-w-6xl mx-auto px-4 py-8">
        {/* Warning Banner */}
        {!isApiConfigured && (
          <div className="mb-6 bg-yellow-50 border-2 border-yellow-200 rounded-2xl p-4">
            <div className="flex items-start gap-3">
              <svg className="w-6 h-6 text-yellow-600 flex-shrink-0 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.213 2.98-1.742 2.98H4.42c-1.53 0-2.493-1.646-1.743-2.98l5.58-9.92zM11 13a1 1 0 11-2 0 1 1 0 012 0zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
              </svg>
              <div className="flex-1">
                <h3 className="font-semibold text-yellow-800 mb-1">API Key Required</h3>
                <p className="text-yellow-700 text-sm mb-3">
                  To use this voice assistant, you need to configure your Groq API key.
                </p>
                <div className="bg-yellow-100 rounded-lg p-3 text-sm text-yellow-800 font-mono">
                  <p>1. Create a <code className="bg-yellow-200 px-1 rounded">.env</code> file in the project root</p>
                  <p>2. Add: <code className="bg-yellow-200 px-1 rounded">VITE_GROQ_API_KEY=your_key_here</code></p>
                  <p className="mt-2 text-xs">Get your free API key from{' '}
                    <a href="https://console.groq.com/keys" target="_blank" rel="noreferrer" className="underline font-semibold">
                      console.groq.com/keys
                    </a>
                  </p>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Status and Main Control */}
        <div className="bg-white/80 backdrop-blur-sm rounded-3xl shadow-xl p-8 mb-8 border border-white/50">
          <div className="flex flex-col lg:flex-row items-center justify-between gap-8">
            {/* Status Indicator */}
            <div className="flex-1">
              <StatusIndicator status={status} language={language} />
            </div>

            {/* Language Selector */}
            <div className="flex-shrink-0">
              <LanguageToggle 
                currentLanguage={selectedLanguage}
                onLanguageChange={(lang) => {
                  setSelectedLanguage(lang);
                  setExplicitLanguage(lang);
                }}
              />
            </div>

            {/* Main Voice Button */}
            <div className="flex-shrink-0">
              <VoiceButton
                onClick={toggleListening}
                isListening={listening}
                isProcessing={processing}
                size="large"
                disabled={!isApiConfigured}
              />
            </div>

            {/* Quick Actions */}
            <div className="flex-1 flex flex-col gap-3 justify-center">
              <div className="flex flex-wrap gap-2 justify-center lg:justify-end">
                <button
                  onClick={startNewConversation}
                  className="px-4 py-2 bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-xl font-medium text-sm transition-colors flex items-center gap-2"
                  disabled={conversationHistory.length === 0}
                >
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                  </svg>
                  New Conversation
                </button>
                <button
                  onClick={retryLast}
                  className="px-4 py-2 bg-blue-100 hover:bg-blue-200 text-blue-700 rounded-xl font-medium text-sm transition-colors flex items-center gap-2"
                  disabled={!canRetry}
                >
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                  </svg>
                  Retry Last
                </button>
                <button
                  onClick={stopAll}
                  className="px-4 py-2 bg-red-100 hover:bg-red-200 text-red-700 rounded-xl font-medium text-sm transition-colors flex items-center gap-2"
                  disabled={!listening && !speaking}
                >
                  <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M6 6h12v12H6z" />
                  </svg>
                  Stop All
                </button>
              </div>
              <p className="text-sm text-gray-500 text-center lg:text-right">
                {listening ? 'Tap again to stop listening' : 'Tap the microphone to start'}
              </p>
            </div>
          </div>
        </div>

        {/* Processing State */}
        {showThinking && (
          <div className="mb-8">
            <ProcessingSteps
              steps={['Listening', 'Processing', 'Responding']}
              currentStep={listening ? 0 : 1}
            />
          </div>
        )}

        {/* Transcript Display */}
        <div className="mb-8">
          <TranscriptDisplay
            transcript={transcript}
            interimTranscript={interimTranscript}
            conversationHistory={conversationHistory}
            isListening={listening}
          />
        </div>

        {/* Response Display */}
        <div className="mb-8">
          <ResponseDisplay response={response} isSpeaking={speaking} error={error} />
        </div>

        {/* Footer */}
        <footer className="mt-12 pt-8 border-t border-gray-200 text-center text-gray-500 text-sm">
          <div className="flex flex-wrap justify-center items-center gap-6 mb-4">
            <div className="flex items-center gap-2">
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M18 10c0 3.866-3.582 7-8 7a8.841 8.841 0 01-4.083-.98L2 17l1.338-3.123C2.493 12.767 2 11.434 2 10c0-3.866 3.582-7 8-7s8 3.134 8 7zM7 9H5v2h2V9zm8 0h-2v2h2V9zM9 9h2v2H9V9z" clipRule="evenodd" />
              </svg>
              <span>Voice-Powered Shopping Assistant</span>
            </div>
            <div className="flex items-center gap-2">
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                <path d="M10 2a6 6 0 00-6 6v3.586l-.707.707A1 1 0 004 14h12a1 1 0 00.707-1.707L16 11.586V8a6 6 0 00-6-6z" />
              </svg>
              <span>Free Groq API (Blazing Fast)</span>
            </div>
            <div className="flex items-center gap-2">
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M5 9V7a5 5 0 0110 0v2a2 2 0 012 2v5a2 2 0 01-2 2H5a2 2 0 01-2-2v-5a2 2 0 012-2zm8-2v2H7V7a3 3 0 016 0z" clipRule="evenodd" />
              </svg>
              <span>Browser-Native</span>
            </div>
          </div>
          <p className="text-gray-400 text-xs">
            QuickMart Voice Assistant v1.0 • Built with React, Web Speech API, and Groq
          </p>
        </footer>
      </main>
    </div>
  );
}

export default App;
