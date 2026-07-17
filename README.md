# SigmaGPT
A MERN-based ChatGPT replica implemented from scratch, now using the lightning-fast **Groq API** (Llama 3.1) for chat completions.

## Features
- **MERN Stack**: MongoDB, Express, React, Node.js
- **Groq API**: Powered by Groq's high-performance inference engine.
- **Persistent Chat**: Conversations are saved and retrieved from MongoDB.

## Getting Started

### Prerequisites
- Node.js installed
- MongoDB installed locally (or a cloud MongoDB URI)
- A [Groq API Key](https://console.groq.com/keys)

### Backend Setup
1. Navigate to the `Backend` directory:
   ```bash
   cd Backend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Create a `.env` file in the `Backend` directory and add your credentials:
   ```env
   MONGODB_URI=mongodb://127.0.0.1:27017/sigmagpt
   GROQ_API_KEY=your_groq_api_key_here
   ```
4. Start the backend server:
   ```bash
   node server.js
   ```

### Frontend Setup
1. Open a new terminal and navigate to the `Frontend` directory:
   ```bash
   cd Frontend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the Vite development server:
   ```bash
   npm run dev
   ```
4. Access the app at [http://localhost:5173](http://localhost:5173).
