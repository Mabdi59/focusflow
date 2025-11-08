import { useState, useEffect, useRef } from 'react';

const TIMER_PRESETS = {
  pomodoro: 25,
  shortBreak: 5,
  longBreak: 15,
  custom: 0,
};

function Timer({ onSessionComplete }) {
  const [sessionType, setSessionType] = useState('pomodoro');
  const [minutes, setMinutes] = useState(TIMER_PRESETS.pomodoro);
  const [seconds, setSeconds] = useState(0);
  const [isActive, setIsActive] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const [customMinutes, setCustomMinutes] = useState(25);
  const intervalRef = useRef(null);
  const startTimeRef = useRef(null);
  const totalDurationRef = useRef(0);

  useEffect(() => {
    if (isActive && !isPaused) {
      if (!startTimeRef.current) {
        startTimeRef.current = Date.now();
        totalDurationRef.current = minutes * 60 + seconds;
      }

      intervalRef.current = setInterval(() => {
        if (seconds === 0) {
          if (minutes === 0) {
            // Timer completed
            clearInterval(intervalRef.current);
            setIsActive(false);
            const duration = Math.round(
              (Date.now() - startTimeRef.current) / 1000 / 60
            );
            onSessionComplete(duration, sessionType);
            playCompletionSound();
          } else {
            setMinutes(minutes - 1);
            setSeconds(59);
          }
        } else {
          setSeconds(seconds - 1);
        }
      }, 1000);
    } else {
      clearInterval(intervalRef.current);
    }

    return () => clearInterval(intervalRef.current);
  }, [isActive, isPaused, minutes, seconds, sessionType, onSessionComplete]);

  const playCompletionSound = () => {
    // Create a simple beep sound
    const audioContext = new (window.AudioContext || window.webkitAudioContext)();
    const oscillator = audioContext.createOscillator();
    const gainNode = audioContext.createGain();

    oscillator.connect(gainNode);
    gainNode.connect(audioContext.destination);

    oscillator.frequency.value = 800;
    oscillator.type = 'sine';

    gainNode.gain.setValueAtTime(0.3, audioContext.currentTime);
    gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.5);

    oscillator.start(audioContext.currentTime);
    oscillator.stop(audioContext.currentTime + 0.5);
  };

  const handleStart = () => {
    setIsActive(true);
    setIsPaused(false);
  };

  const handlePause = () => {
    setIsPaused(!isPaused);
  };

  const handleReset = () => {
    setIsActive(false);
    setIsPaused(false);
    startTimeRef.current = null;
    const presetMinutes =
      sessionType === 'custom' ? customMinutes : TIMER_PRESETS[sessionType];
    setMinutes(presetMinutes);
    setSeconds(0);
  };

  const handleSessionTypeChange = (type) => {
    setSessionType(type);
    setIsActive(false);
    setIsPaused(false);
    startTimeRef.current = null;
    if (type === 'custom') {
      setMinutes(customMinutes);
    } else {
      setMinutes(TIMER_PRESETS[type]);
    }
    setSeconds(0);
  };

  const handleCustomMinutesChange = (value) => {
    const newMinutes = parseInt(value) || 1;
    setCustomMinutes(newMinutes);
    if (sessionType === 'custom' && !isActive) {
      setMinutes(newMinutes);
    }
  };

  const formatTime = (mins, secs) => {
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const progress = totalDurationRef.current > 0
    ? ((totalDurationRef.current - (minutes * 60 + seconds)) / totalDurationRef.current) * 100
    : 0;

  return (
    <div className="bg-white rounded-2xl shadow-xl p-8">
      <div className="mb-6">
        <div className="flex flex-wrap gap-2 justify-center">
          {Object.keys(TIMER_PRESETS).map((type) => (
            <button
              key={type}
              onClick={() => handleSessionTypeChange(type)}
              disabled={isActive}
              className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                sessionType === type
                  ? 'bg-indigo-600 text-white'
                  : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
              } ${isActive ? 'opacity-50 cursor-not-allowed' : ''}`}
            >
              {type === 'pomodoro'
                ? 'Pomodoro (25m)'
                : type === 'shortBreak'
                ? 'Short Break (5m)'
                : type === 'longBreak'
                ? 'Long Break (15m)'
                : 'Custom'}
            </button>
          ))}
        </div>

        {sessionType === 'custom' && (
          <div className="mt-4 flex items-center justify-center gap-2">
            <label className="text-gray-700 font-medium">Minutes:</label>
            <input
              type="number"
              min="1"
              max="120"
              value={customMinutes}
              onChange={(e) => handleCustomMinutesChange(e.target.value)}
              disabled={isActive}
              className="w-20 px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
          </div>
        )}
      </div>

      <div className="relative mb-8">
        <div className="text-center">
          <div className="text-7xl font-bold text-indigo-900 mb-4">
            {formatTime(minutes, seconds)}
          </div>
          <div className="w-full bg-gray-200 rounded-full h-2">
            <div
              className="bg-indigo-600 h-2 rounded-full transition-all duration-1000"
              style={{ width: `${progress}%` }}
            ></div>
          </div>
        </div>
      </div>

      <div className="flex gap-4 justify-center">
        {!isActive ? (
          <button
            onClick={handleStart}
            className="px-8 py-3 bg-green-500 text-white rounded-lg font-semibold hover:bg-green-600 transition-colors shadow-md"
          >
            Start
          </button>
        ) : (
          <button
            onClick={handlePause}
            className="px-8 py-3 bg-yellow-500 text-white rounded-lg font-semibold hover:bg-yellow-600 transition-colors shadow-md"
          >
            {isPaused ? 'Resume' : 'Pause'}
          </button>
        )}
        <button
          onClick={handleReset}
          className="px-8 py-3 bg-red-500 text-white rounded-lg font-semibold hover:bg-red-600 transition-colors shadow-md"
        >
          Reset
        </button>
      </div>
    </div>
  );
}

export default Timer;
