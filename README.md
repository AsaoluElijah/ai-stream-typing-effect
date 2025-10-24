# AI Stream Chat

A modern, real-time AI chat application built with Next.js that provides an interactive conversation experience with Google's Gemini AI model. The app features streaming text responses, reasoning transparency, and a clean, responsive interface.

## Features

- **AI Chat Interface**: Interactive chat with Google's Gemini 2.5 Flash model
- **Real-time Streaming**: Text responses stream in real-time with typing animations
- **Reasoning Transparency**: View AI reasoning process with expandable/collapsible sections
- **Responsive Design**: Clean, modern UI that works on desktop and mobile
- **Fast Performance**: Optimized with Next.js 15 and React 19

## Installation

### Prerequisites

- Node.js 18+ 
- npm or yarn package manager
- Google AI API key

### Setup

1. **Clone the repository**
   ```bash
   git clone [<your-repo-url>](https://github.com/AsaoluElijah/ai-stream-typing-effect)
   cd ai-stream-typing-effect
   ```

2. **Install dependencies**
   ```bash
   npm install
   # or
   yarn install
   ```

3. **Set up environment variables**
   
   Create a `.env.local` file in the root directory:
   ```bash
   GOOGLE_GENERATIVE_AI_API_KEY=your_google_api_key_here
   ```

   To get a Google AI API key:
   - Visit [Google AI Studio](https://aistudio.google.com/)
   - Sign in with your Google account
   - Create a new API key
   - Copy the key to your `.env.local` file

4. **Run the development server**
   ```bash
   npm run dev
   # or
   yarn dev
   ```

5. **Open your browser**
   
   Navigate to [http://localhost:3000](http://localhost:3000) to see the application.

## Usage

1. **Start a conversation**: Type your message in the input field at the bottom
2. **View responses**: AI responses will stream in real-time with typing animations
3. **Explore reasoning**: Click "Show reasoning" to see the AI's thought process
4. **Continue chatting**: The conversation history is maintained throughout the session

## Development

### Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server
