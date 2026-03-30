// Status Indicator Component
// Displays current voice assistant state

import { languageNames } from '../utils/languageDetector.js';

const statusConfig = {
  idle: {
    label: 'Ready',
    color: 'bg-gray-500',
    textColor: 'text-gray-700',
    ringColor: 'ring-gray-300',
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11a7 7 0 01-7 7m0 0a7 7 0 01-7-7m7 7v4m0 0H8m4 0h4m-4-8a3 3 0 01-3-3V5a3 3 0 116 0v6a3 3 0 01-3 3z" />
      </svg>
    )
  },
  listening: {
    label: 'Listening...',
    color: 'bg-green-500',
    textColor: 'text-green-700',
    ringColor: 'ring-green-400 animate-pulse',
    icon: (
      <svg className="w-6 h-6 animate-pulse" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11a7 7 0 01-7 7m0 0a7 7 0 01-7-7m7 7v4m0 0H8m4 0h4m-4-8a3 3 0 01-3-3V5a3 3 0 116 0v6a3 3 0 01-3 3z" />
      </svg>
    )
  },
  processing: {
    label: 'Thinking...',
    color: 'bg-yellow-500',
    textColor: 'text-yellow-700',
    ringColor: 'ring-yellow-400 animate-spin',
    icon: (
      <svg className="w-6 h-6 animate-spin" fill="none" viewBox="0 0 24 24">
        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
      </svg>
    )
  },
  speaking: {
    label: 'Speaking...',
    color: 'bg-blue-500',
    textColor: 'text-blue-700',
    ringColor: 'ring-blue-400 animate-pulse',
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.536 8.464a5 5 0 010 7.072m2.828-9.9a9 9 0 010 12.728M5.586 15H4a1 1 0 01-1-1v-4a1 1 0 011-1h1.586l4.707-4.707C10.923 3.663 12 4.109 12 5v14c0 .891-1.077 1.337-1.707.707L5.586 15z" />
      </svg>
    )
  }
};

export function StatusIndicator({ status, language }) {
  const config = statusConfig[status] || statusConfig.idle;
  const languageLabel = languageNames[language] || language;

  return (
    <div className="flex flex-col items-center gap-3">
      {/* Status Ring */}
      <div
        className={`relative flex items-center justify-center w-20 h-20 rounded-full ${config.ringColor} ring-4 ring-offset-2`}
      >
        <div className={`${config.color} p-4 rounded-full`}>
          <div className="text-white">
            {config.icon}
          </div>
        </div>
      </div>

      {/* Status Text */}
      <div className="text-center">
        <p className={`font-semibold text-lg ${config.textColor}`}>
          {config.label}
        </p>
        <p className="text-sm text-gray-600 mt-1">
          Language: {languageLabel}
        </p>
      </div>
    </div>
  );
}

export default StatusIndicator;
