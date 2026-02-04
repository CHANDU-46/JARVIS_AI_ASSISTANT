# Jarvis AI Assistant 🤖

A personal AI assistant powered by **self-hosted LLaMA** via Ollama and Pinecone vector database.

## Features

- ✅ **Self-Hosted LLM**: Uses Ollama with LLaMA 3.2 running locally
- ✅ **Vector Database**: Pinecone for knowledge storage and retrieval
- ✅ **Chatbot UI**: Beautiful conversational interface
- ✅ **Express Server**: RESTful API backend

## Setup Instructions

### 1. Install Dependencies

```bash
npm install
```

### 2. Install Ollama (Self-Hosted LLaMA)

#### Download and Install:
1. Visit [https://ollama.com/download](https://ollama.com/download)
2. Download for Windows
3. Install and run Ollama

#### Pull LLaMA Model:
```bash
ollama pull llama3.2
```

This downloads the LLaMA model to your local machine (about 2GB).

### 3. Get Pinecone API Key

1. Visit [https://app.pinecone.io/](https://app.pinecone.io/)
2. Sign up for a free account
3. Create a new index named: `jarvis-knowledge`
   - Dimensions: 1536
   - Metric: cosine
4. Get your API key and environment

### 4. Configure Environment Variables

Open the `.env` file and add your Pinecone credentials:

```env
PINECONE_API_KEY=your_pinecone_api_key_here
PINECONE_ENVIRONMENT=your_pinecone_environment
PINECONE_INDEX_NAME=jarvis-knowledge
PORT=3000
```

(No Groq API key needed - Ollama runs locally!)

### 5. Run the Server

```bash
npm start
```

Or:

```bash
node Server.js
```

### 6. Open the Chatbot

Visit [http://localhost:3000](http://localhost:3000) in your browser.

## Architecture
User → Chat UI → Backend (Node.js) → Self-Hosted LLaMA (Ollama) + Pinecone Vector DB → Response

## Technologies Used
- **Backend**: Node.js, Express
- **LLM**: Ollama with LLaMA 3.2 (Self-Hosted)
- **Vector DB**: Pinecone
- **Frontend**: HTML, CSS, JavaScript

## Assignment Requirements Met

✅ **Self-hosted large language model** (LLaMA via Ollama running locally)  
✅ **Vector database integration** (Pinecone)  
✅ **Conversational chatbot UI**  
✅ **Enterprise knowledge retrieval**  

## Example Use Case
An employee asks about company policies and gets instant AI-powered answers from the self-hosted LLaMA model.
