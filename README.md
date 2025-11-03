# AI Voice Assistant

An interactive voice assistant that combines OpenAI's language model with speech recognition and synthesis capabilities, allowing users to have natural conversations with an AI.

## Features

- 🎙️ Real-time speech recognition
- 🤖 AI-powered responses using OpenAI's LLaMA model
- 🔊 Text-to-speech synthesis
- 💫 Interactive UI with visual feedback
- 🌐 Web-based interface

## Tech Stack

- **Frontend:**
  - HTML/CSS/JavaScript
  - Web Speech API for speech recognition and synthesis
  - Dynamic visual feedback system

- **Backend:**
  - Node.js
  - Express.js
  - OpenAI API integration

## Prerequisites

Before running this project, make sure you have:

- Node.js installed (v14 or higher)
- An OpenAI API key
- Modern web browser that supports Web Speech API

## Installation

1. Clone the repository:
   ```bash
   git clone <repository-url>
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Create a `.env` file in the root directory with your OpenAI configuration:
   ```
   OPENAI_API_KEY=your_api_key_here
   OPENAI_BASE_URL=your_base_url_here
   PORT=3000
   ```

## Usage

1. Start the server:
   ```bash
   npm start
   ```

2. Open your web browser and navigate to `http://localhost:3000`

3. Click the "Start" button to begin voice recognition

4. Speak your query and wait for the AI response

5. Click "Stop" to end the session

## Project Structure

```
.
├── api/
│   ├── ai.js           # AI integration and response handling
│   ├── server.js       # Express server setup
│   └── config/
│       └── config.js   # Configuration settings
├── client/
│   ├── index.html      # Web interface
│   ├── script.js       # Frontend logic
│   └── style.css       # Styling
└── package.json        # Project dependencies
```

## Features in Detail

- **Continuous Speech Recognition**: The application listens continuously for user input using the Web Speech API
- **AI Processing**: Utilizes OpenAI's LLaMA model for generating contextual responses
- **Voice Synthesis**: Converts AI responses to speech for a natural conversation flow
- **Visual Feedback**: Provides real-time status indicators for listening and speaking states

## Acknowledgments

- OpenAI for providing the AI model
- Web Speech API for enabling voice interactions
- Express.js community for the robust server framework
