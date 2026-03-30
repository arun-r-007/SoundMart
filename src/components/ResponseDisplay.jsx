// Response Display Component
// Shows the assistant's response with animations

export function ResponseDisplay({
  response,
  isSpeaking,
  error
}) {
  if (error) {
    return (
      <div className="w-full max-w-3xl mx-auto">
        <div className="bg-red-50 border-2 border-red-200 rounded-2xl p-6 animate-fade-in">
          <div className="flex items-start gap-3">
            <div className="flex-shrink-0">
              <div className="w-10 h-10 rounded-full bg-red-100 flex items-center justify-center">
                <svg className="w-6 h-6 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
            </div>
            <div className="flex-1">
              <h3 className="font-semibold text-red-800 mb-2">Oops! Something went wrong</h3>
              <p className="text-red-700">{error}</p>
              <div className="mt-4 p-3 bg-red-100 rounded-lg text-sm text-red-800">
                <p className="font-medium mb-1">Troubleshooting tips:</p>
                <ul className="list-disc list-inside space-y-1 text-red-700">
                  <li>Check your internet connection</li>
                  <li>Verify your Groq API key is set in .env file</li>
                  <li>Try refreshing the page</li>
                  <li>Make sure microphone permissions are granted</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (!response) {
    return (
      <div className="w-full max-w-3xl mx-auto">
        <div className="bg-gray-50 rounded-2xl shadow-sm p-6 border-2 border-dashed border-gray-200 text-center">
          <div className="text-gray-400">
            <svg className="w-12 h-12 mx-auto mb-3 opacity-50" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
            </svg>
            <p className="text-lg font-medium">Assistant response will appear here</p>
            <p className="text-sm mt-1">Ask about products, prices, or store navigation</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="w-full max-w-3xl mx-auto">
      <div className={`relative bg-white rounded-2xl shadow-lg p-6 border-2 transition-all duration-300 ${isSpeaking ? 'border-blue-200 ring-2 ring-blue-100' : 'border-purple-100'}`}>
        {/* Speaker indicator */}
        {isSpeaking && (
          <div className="absolute -top-3 left-6">
            <div className="bg-blue-500 text-white text-xs font-semibold px-3 py-1 rounded-full flex items-center gap-1 shadow-md">
              <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 24 24">
                <path d="M3 9v6h4l5 5V4L7 9H3zm13.5 3c0-1.77-1.02-3.29-2.5-4.03v8.05c1.48-.73 2.5-2.25 2.5-4.02zM14 3.23v2.06c2.89.86 5 3.54 5 6.71s-2.11 5.85-5 6.71v2.06c4.01-.91 7-4.49 7-8.77s-2.99-7.86-7-8.77z" />
              </svg>
              Speaking
            </div>
          </div>
        )}

        <div className="flex items-start gap-3">
          <div className="flex-shrink-0">
            <div className={`w-12 h-12 rounded-full flex items-center justify-center ${isSpeaking ? 'bg-blue-100 animate-pulse' : 'bg-purple-100'}`}>
              <svg className="w-7 h-7 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
              </svg>
            </div>
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-sm text-gray-500 mb-2 font-medium">Assistant</p>
            <p className="text-lg text-gray-900 leading-relaxed whitespace-pre-wrap break-words">
              {response}
            </p>

            {/* Audio waveform animation when speaking */}
            {isSpeaking && (
              <div className="flex items-center gap-1 mt-4 h-8">
                {[...Array(12)].map((_, i) => (
                  <div
                    key={i}
                    className="w-1 bg-gradient-to-t from-blue-400 to-blue-600 rounded-full animate-waveform"
                    style={{
                      height: `${Math.random() * 100}%`,
                      animationDelay: `${i * 0.1}s`,
                      animationDuration: `${0.6 + Math.random() * 0.4}s`
                    }}
                  ></div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Message timestamp */}
      <div className="text-center mt-3">
        <span className="text-xs text-gray-400">Response generated just now</span>
      </div>
    </div>
  );
}

export default ResponseDisplay;
