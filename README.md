# FocusFlow 🎯

AI-powered productivity timer that combines Pomodoro focus sessions with smart coaching and progress tracking.

## Features

- **Pomodoro Timer**: Classic 25-minute focus sessions with customizable durations
- **Break Timers**: Short (5 min) and long (15 min) break options
- **Custom Timer**: Set your own focus duration
- **Session Notes**: Record what you're working on during each session
- **AI Feedback**: Get personalized productivity advice and summaries after each session using OpenAI
- **Beautiful UI**: Modern, responsive design with Tailwind CSS
- **Sound Notifications**: Audio alert when your session completes

## Tech Stack

### Frontend
- **React** - UI library
- **Vite** - Build tool and dev server
- **Tailwind CSS** - Utility-first CSS framework

### Backend
- **Node.js** - Runtime environment
- **Express** - Web framework
- **OpenAI API** - AI-powered session feedback
- **CORS** - Cross-origin resource sharing

## Prerequisites

- Node.js (v16 or higher)
- npm or yarn
- OpenAI API key (optional - app works with fallback responses if not configured)

## Installation

### 1. Clone the repository

```bash
git clone https://github.com/Mabdi59/focusflow.git
cd focusflow
```

### 2. Set up the Backend

```bash
cd backend
npm install
```

Create a `.env` file in the `backend` directory:

```bash
cp .env.example .env
```

Edit `.env` and add your OpenAI API key:

```
PORT=5000
OPENAI_API_KEY=your_openai_api_key_here
```

**Note**: If you don't have an OpenAI API key, the app will still work with fallback responses.

### 3. Set up the Frontend

```bash
cd ../frontend
npm install
```

## Running the Application

### Development Mode

You need to run both the backend and frontend servers:

**Terminal 1 - Backend:**
```bash
cd backend
npm run dev
```

**Terminal 2 - Frontend:**
```bash
cd frontend
npm run dev
```

The application will be available at:
- Frontend: http://localhost:3000
- Backend API: http://localhost:5000

### Production Build

**Build the frontend:**
```bash
cd frontend
npm run build
```

**Run the backend:**
```bash
cd backend
npm start
```

## Usage

1. **Select a timer type**: Choose between Pomodoro (25 min), Short Break (5 min), Long Break (15 min), or Custom duration
2. **Add notes** (optional): Describe what you're working on to get more personalized AI feedback
3. **Start the timer**: Click "Start" to begin your focus session
4. **Stay focused**: Work until the timer completes
5. **Get AI feedback**: Receive personalized productivity advice and session summary
6. **Start a new session**: Click "Start New Session" to begin again

## API Endpoints

### GET `/api/health`
Health check endpoint to verify the backend is running.

**Response:**
```json
{
  "status": "ok",
  "message": "FocusFlow backend is running"
}
```

### POST `/api/session-feedback`
Get AI-powered feedback for a completed focus session.

**Request Body:**
```json
{
  "duration": 25,
  "notes": "Working on React components",
  "sessionType": "pomodoro"
}
```

**Response:**
```json
{
  "success": true,
  "feedback": "Great job completing your 25-minute Pomodoro session...",
  "duration": 25,
  "notes": "Working on React components",
  "sessionType": "pomodoro"
}
```

## Project Structure

```
focusflow/
├── backend/
│   ├── index.js           # Express server and API routes
│   ├── package.json       # Backend dependencies
│   └── .env.example       # Environment variables template
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── Timer.jsx         # Pomodoro timer component
│   │   │   ├── SessionNotes.jsx  # Notes input component
│   │   │   └── AIFeedback.jsx    # AI feedback display
│   │   ├── App.jsx        # Main application component
│   │   ├── main.jsx       # React entry point
│   │   └── index.css      # Global styles with Tailwind
│   ├── index.html         # HTML template
│   ├── vite.config.js     # Vite configuration
│   ├── tailwind.config.js # Tailwind configuration
│   └── package.json       # Frontend dependencies
└── README.md              # This file
```

## Environment Variables

### Backend (.env)

- `PORT` - Backend server port (default: 5000)
- `OPENAI_API_KEY` - Your OpenAI API key (optional)

## Troubleshooting

### Backend won't start
- Make sure port 5000 is not in use by another application
- Check that all dependencies are installed: `npm install`
- Verify your `.env` file exists (copy from `.env.example`)

### Frontend won't connect to backend
- Ensure the backend is running on port 5000
- Check that the proxy configuration in `vite.config.js` is correct
- Clear browser cache and restart the dev server

### OpenAI API errors
- Verify your API key is correct in the `.env` file
- Check that you have credits available in your OpenAI account
- The app will automatically fall back to default responses if the API fails

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## License

This project is licensed under the ISC License.
