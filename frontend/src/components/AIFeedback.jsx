function AIFeedback({ feedback, isLoading, onNewSession }) {
  if (isLoading) {
    return (
      <div className="bg-white rounded-2xl shadow-xl p-8">
        <div className="text-center">
          <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-600 mb-4"></div>
          <p className="text-gray-600">Generating your personalized feedback...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-2xl shadow-xl p-8">
      <div className="text-center mb-6">
        <div className="text-6xl mb-4">🎉</div>
        <h2 className="text-3xl font-bold text-gray-800 mb-2">Session Complete!</h2>
        <p className="text-gray-600">
          You completed a {feedback.duration}-minute {feedback.sessionType || 'focus'} session
        </p>
      </div>

      <div className="bg-indigo-50 rounded-xl p-6 mb-6">
        <div className="flex items-start gap-3">
          <div className="text-3xl">🤖</div>
          <div className="flex-1">
            <h3 className="text-xl font-semibold text-indigo-900 mb-2">AI Coach Feedback</h3>
            <p className="text-gray-700 leading-relaxed whitespace-pre-wrap">
              {feedback.feedback}
            </p>
            {feedback.fallback && (
              <p className="text-xs text-gray-500 mt-2 italic">
                (OpenAI API not configured - using fallback response)
              </p>
            )}
          </div>
        </div>
      </div>

      {feedback.notes && (
        <div className="bg-gray-50 rounded-xl p-6 mb-6">
          <h3 className="text-lg font-semibold text-gray-800 mb-2">Your Notes</h3>
          <p className="text-gray-700">{feedback.notes}</p>
        </div>
      )}

      <button
        onClick={onNewSession}
        className="w-full px-8 py-4 bg-indigo-600 text-white rounded-lg font-semibold hover:bg-indigo-700 transition-colors shadow-md"
      >
        Start New Session
      </button>
    </div>
  );
}

export default AIFeedback;
