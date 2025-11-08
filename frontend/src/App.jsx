import { useState } from 'react';
import Timer from './components/Timer';
import SessionNotes from './components/SessionNotes';
import AIFeedback from './components/AIFeedback';

function App() {
  const [notes, setNotes] = useState('');
  const [feedback, setFeedback] = useState(null);
  const [isLoading, setIsLoading] = useState(false);

  const handleSessionComplete = async (duration, sessionType) => {
    setIsLoading(true);
    try {
      const response = await fetch('/api/session-feedback', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          duration,
          notes,
          sessionType,
        }),
      });

      const data = await response.json();
      setFeedback(data);
    } catch (error) {
      console.error('Error fetching feedback:', error);
      setFeedback({
        success: false,
        feedback: 'Unable to generate feedback at this time. Great job on your session!',
      });
    } finally {
      setIsLoading(false);
    }
  };

  const handleNewSession = () => {
    setFeedback(null);
    setNotes('');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      <div className="container mx-auto px-4 py-8">
        <header className="text-center mb-12">
          <h1 className="text-5xl font-bold text-indigo-900 mb-2">FocusFlow</h1>
          <p className="text-lg text-indigo-600">AI-Powered Productivity Timer</p>
        </header>

        <div className="max-w-2xl mx-auto">
          {!feedback ? (
            <div className="space-y-6">
              <Timer onSessionComplete={handleSessionComplete} />
              <SessionNotes notes={notes} setNotes={setNotes} />
            </div>
          ) : (
            <AIFeedback
              feedback={feedback}
              isLoading={isLoading}
              onNewSession={handleNewSession}
            />
          )}
        </div>

        <footer className="text-center mt-12 text-gray-600">
          <p>Build your focus, one session at a time 🎯</p>
        </footer>
      </div>
    </div>
  );
}

export default App;
