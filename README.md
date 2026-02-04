# Jarvis AI Assistant 🤖

A personal AI assistant powered by Groq's LLaMA model and Pinecone vector database.

## Features

- ✅ **LLM Integration**: Uses Groq API with LLaMA 3.3 70B model
- ✅ **Vector Database**: Pinecone for knowledge storage and retrieval
- ✅ **Chatbot UI**: Beautiful conversational interface
- ✅ **Express Server**: RESTful API backend

## Setup Instructions

### 1. Install Dependencies

```bash
npm install
```

### 2. Get API Keys

#### Groq API Key (Free):
1. Visit [https://console.groq.com/keys](https://console.groq.com/keys)
2. Sign up for a free account
3. Create a new API key
4. Copy the key

#### Pinecone API Key (Free):
1. Visit [https://app.pinecone.io/](https://app.pinecone.io/)
2. Sign up for a free account
3. Create a new project
4. Get your API key from the dashboard
5. Note your environment (e.g., `us-east-1-aws`)

### 3. Configure Environment Variables

Open the `.env` file and add your API keys:

```env
GROQ_API_KEY=your_groq_api_key_here
PINECONE_API_KEY=your_pinecone_api_key_here
PINECONE_ENVIRONMENT=your_pinecone_environment
PINECONE_INDEX_NAME=jarvis-knowledge
PORT=3000
```

### 4. Run the Server

```bash
npm start
```

Or:

```bash
node Server.js
```

### 5. Open the Chatbot

Visit [http://localhost:3000](http://localhost:3000) in your browser.

## Architecture
User → Chat UI → Backend (Node.js) → Groq LLM (LLaMA) + Pinecone Vector DB → Response

## Technologies Used
- **Backend**: Node.js, Express
- **LLM**: Groq API (LLaMA 3.3 70B)
- **Vector DB**: Pinecone
- **Frontend**: HTML, CSS, JavaScript

## Assignment Requirements Met

✅ Self-hosted large language model (using Groq's LLaMA API)  
✅ Vector database integration (Pinecone)  
✅ Conversational chatbot UI  
✅ Enterprise knowledge retrieval  

## Example Use Case
An employee asks about company policies and gets instant AI-powered answers.
