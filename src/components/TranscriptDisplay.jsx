// Transcript Display Component
// Shows live transcription and conversation history

export function TranscriptDisplay({
  transcript,
  interimTranscript,
  conversationHistory,
  isListening
}) {
  const formatTimestamp = (msAgo) => {
    const seconds = Math.floor(msAgo / 1000);
    if (seconds < 60) return 'just now';
    const minutes = Math.floor(seconds / 60);
    if (minutes < 60) return `${minutes}m ago`;
    const hours = Math.floor(minutes / 60);
    return `${hours}h ago`;
  };

  const getCurrentTranscript = () => {
    if (interimTranscript) {
      return transcript + ' ' + interimTranscript;
    }
    return transcript;
  };

  const currentTranscript = getCurrentTranscript();
  const hasCurrent = currentTranscript && currentTranscript.trim().length > 0;

  return (
    <div className="w-full max-w-3xl mx-auto">
      {/* Current Live Transcript */}
      <div className="mb-6">
        {hasCurrent ? (
          <div className="relative">
            <div className="bg-white rounded-2xl shadow-lg p-6 border-2 border-blue-100">
              <div className="flex items-start gap-3">
                <div className="flex-shrink-0">
                  <div className={`w-10 h-10 rounded-full flex items-center justify-center ${isListening ? 'bg-green-100 animate-pulse' : 'bg-gray-100'}`}>
                    <svg className="w-6 h-6 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11a7 7 0 01-7 7m0 0a7 7 0 01-7-7m7 7v4m0 0H8m4 0h4m-4-8a3 3 0 01-3-3V5a3 3 0 116 0v6a3 3 0 01-3 3z" />
                    </svg>
                  </div>
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm text-gray-500 mb-2">You</p>
                  <p className="text-lg text-gray-900 leading-relaxed">
                    {interimTranscript ? (
                      <>
                        {transcript}
                        <span className="text-blue-500 italic">{interimTranscript}</span>
                      </>
                    ) : (
                      transcript
                    )}
                  </p>
                  {isListening && (
                    <div className="flex items-center gap-2 mt-2 text-green-600">
                      <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></span>
                      <span className="text-sm">Listening...</span>
                    </div>
                  )}
                </div>
              </div>
            </div>
            {/* Animated cursor for interim results */}
            {interimTranscript && (
              <div className="absolute -bottom-2 left-16">
                <span className="inline-block w-0.5 h-5 bg-blue-500 animate-blink"></span>
              </div>
            )}
          </div>
        ) : (
          <div className="bg-gray-50 rounded-2xl shadow-sm p-6 border-2 border-dashed border-gray-200 text-center">
            <div className="text-gray-400">
              <svg className="w-12 h-12 mx-auto mb-3 opacity-50" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11a7 7 0 01-7 7m0 0a7 7 0 01-7-7m7 7v4m0 0H8m4 0h4m-4-8a3 3 0 01-3-3V5a3 3 0 116 0v6a3 3 0 01-3 3z" />
              </svg>
              <p className="text-lg font-medium">Tap the microphone to start</p>
              <p className="text-sm mt-1">Your speech will appear here</p>
            </div>
          </div>
        )}
      </div>

      {/* Conversation History */}
      {conversationHistory.length > 0 && (
        <div className="space-y-3">
          <h3 className="text-sm font-semibold text-gray-500 uppercase tracking-wider">
            Recent Conversations
          </h3>
          <div className="space-y-2 max-h-64 overflow-y-auto">
            {conversationHistory.slice(1).reverse().map((item, index) => (
              <div
                key={conversationHistory.length - 1 - index}
                className="bg-gray-50 rounded-xl p-4 border border-gray-100 hover:bg-gray-100 transition-colors"
              >
                <div className="flex items-start gap-3">
                  {/* User message */}
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <div className="w-6 h-6 rounded-full bg-blue-100 flex items-center justify-center">
                        <svg className="w-3 h-3 text-blue-600" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z" clipRule="evenodd" />
                        </svg>
                      </div>
                      <span className="text-xs text-gray-500">You</span>
                    </div>
                    <p className="text-sm text-gray-800 ml-8">{item.user}</p>
                  </div>
                </div>
                {/* Assistant response */}
                {item.assistant && (
                  <div className="flex items-start gap-3 mt-3">
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-1">
                        <div className="w-6 h-6 rounded-full bg-purple-100 flex items-center justify-center">
                          <svg className="w-3 h-3 text-purple-600" fill="currentColor" viewBox="0 0 20 20">
                            <path d="M10 2a8 8 0 100 16 8 8 0 000-16zM8 7a1 1 0 00-1 1v4a1 1 0 001 1h4a1 1 0 001-1V8a1 1 0 00-1-1H8z" />
                          </svg>
                        </div>
                        <span className="text-xs text-gray-500">Assistant</span>
                      </div>
                      <p className="text-sm text-gray-800 ml-8">{item.assistant}</p>
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

export default TranscriptDisplay;
