// Thinking Indicator Component
// Shows loading state while processing

export function ThinkingIndicator({
  text = 'Thinking...',
  dots = 3,
  className = ''
}) {
  const dotElements = [...Array(dots)].map((_, i) => (
    <span
      key={i}
      className="inline-block w-2 h-2 mx-1 bg-current rounded-full animate-bounce"
      style={{
        animationDelay: `${i * 0.15}s`,
        animationDuration: '0.8s'
      }}
    ></span>
  ));

  return (
    <div className={`flex items-center justify-center gap-2 text-gray-600 ${className}`}>
      <svg className="w-5 h-5 animate-spin text-blue-500" fill="none" viewBox="0 0 24 24">
        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
      </svg>
      <span className="font-medium">
        {text}
        {dotElements}
      </span>
    </div>
  );
}

// Processing step indicator
export function ProcessingSteps({
  steps = ['Listening', 'Processing', 'Responding'],
  currentStep = 0,
  className = ''
}) {
  return (
    <div className={`space-y-3 ${className}`}>
      {steps.map((step, index) => {
        const isActive = index === currentStep;
        const isCompleted = index < currentStep;

        return (
          <div
            key={index}
            className={`flex items-center gap-3 transition-all duration-300 ${
              isActive ? 'opacity-100' : 'opacity-60'
            }`}
          >
            {/* Step indicator */}
            <div
              className={`flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center text-sm font-semibold transition-all duration-300 ${
                isCompleted
                  ? 'bg-green-100 text-green-600'
                  : isActive
                  ? 'bg-blue-100 text-blue-600 ring-2 ring-blue-400'
                  : 'bg-gray-100 text-gray-400'
              }`}
            >
              {isCompleted ? (
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                </svg>
              ) : (
                index + 1
              )}
            </div>

            {/* Step label */}
            <span
              className={`font-medium ${
                isActive ? 'text-blue-700' : isCompleted ? 'text-green-700' : 'text-gray-500'
              }`}
            >
              {step}
            </span>

            {/* Progress bar for completed steps */}
            {index < steps.length - 1 && (
              <div className="flex-1 ml-2">
                <div className="h-1 bg-gray-200 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-gradient-to-r from-blue-500 to-green-500 transition-all duration-500"
                    style={{
                      width: isCompleted ? '100%' : isActive ? '50%' : '0%'
                    }}
                  ></div>
                </div>
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}

// Skeleton loader for response
export function ResponseSkeleton({ className = '' }) {
  return (
    <div className={`space-y-3 ${className}`}>
      <div className="flex items-start gap-3">
        <div className="w-10 h-10 rounded-full bg-purple-100 animate-pulse flex-shrink-0"></div>
        <div className="flex-1 space-y-2">
          <div className="h-4 bg-gray-200 rounded animate-pulse w-1/4"></div>
          <div className="space-y-2">
            <div className="h-4 bg-gray-200 rounded animate-pulse"></div>
            <div className="h-4 bg-gray-200 rounded animate-pulse w-5/6"></div>
            <div className="h-4 bg-gray-200 rounded animate-pulse w-4/6"></div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ThinkingIndicator;
