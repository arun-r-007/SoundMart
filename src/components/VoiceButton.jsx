// Voice Button Component
// Main microphone button with visual states

export function VoiceButton({
  onClick,
  isListening,
  isProcessing,
  size = 'large',
  disabled = false,
  className = ''
}) {
  const sizeClasses = {
    small: 'w-12 h-12',
    medium: 'w-16 h-16',
    large: 'w-24 h-24'
  };

  const getButtonClasses = () => {
    const base = [
      sizeClasses[size] || sizeClasses.large,
      'relative rounded-full flex items-center justify-center cursor-pointer transition-all duration-300',
      'shadow-lg hover:shadow-xl active:scale-95',
      disabled ? 'opacity-50 cursor-not-allowed' : ''
    ];

    if (isListening) {
      base.push(
        'bg-gradient-to-br from-green-500 to-green-600 ring-4 ring-green-400 ring-offset-2 animate-pulse'
      );
    } else if (isProcessing) {
      base.push(
        'bg-gradient-to-br from-yellow-500 to-yellow-600 ring-4 ring-yellow-400 ring-offset-2'
      );
    } else {
      base.push(
        'bg-gradient-to-br from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 ring-2 ring-blue-400 ring-offset-2'
      );
    }

    return base.join(' ');
  };

  const getInnerIcon = () => {
    if (isListening) {
      return (
        <svg className="w-1/2 h-1/2 text-white animate-pulse" fill="currentColor" viewBox="0 0 24 24">
          <path d="M12 14c1.66 0 3-1.34 3-3V5c0-1.66-1.34-3-3-3S9 3.34 9 5v6c0 1.66 1.34 3 3 3z" />
          <path d="M17 11c0 2.76-2.24 5-5 5s-5-2.24-5-5H5c0 3.53 2.61 6.43 6 6.92V21h2v-3.08c3.39-.49 6-3.39 6-6.92h-2z" />
        </svg>
      );
    } else if (isProcessing) {
      return (
        <svg className="w-1/2 h-1/2 text-white animate-spin" fill="none" viewBox="0 0 24 24">
          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
        </svg>
      );
    } else {
      return (
        <svg className="w-1/2 h-1/2 text-white" fill="currentColor" viewBox="0 0 24 24">
          <path d="M12 14c1.66 0 3-1.34 3-3V5c0-1.66-1.34-3-3-3S9 3.34 9 5v6c0 1.66 1.34 3 3 3z" />
          <path d="M17 11c0 2.76-2.24 5-5 5s-5-2.24-5-5H5c0 3.53 2.61 6.43 6 6.92V21h2v-3.08c3.39-.49 6-3.39 6-6.92h-2z" />
        </svg>
      );
    }
  };

  return (
    <button
      onClick={onClick}
      disabled={disabled}
      className={getButtonClasses()}
      aria-label={isListening ? 'Stop listening' : 'Start listening'}
    >
      {getInnerIcon()}
      {/* Ripple effect container */}
      {!disabled && (
        <>
          {isListening && (
            <span className="absolute inset-0 rounded-full bg-green-400 animate-ping opacity-30"></span>
          )}
          {!isListening && !isProcessing && (
            <span className="absolute inset-0 rounded-full bg-blue-400 opacity-0 hover:opacity-20 transition-opacity"></span>
          )}
        </>
      )}
    </button>
  );
}

export default VoiceButton;
