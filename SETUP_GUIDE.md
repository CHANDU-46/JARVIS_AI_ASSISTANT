# 🚀 Quick Start Guide - Jarvis AI Assistant

## Step 1: Get Your API Keys

### Groq API (FREE) - For LLaMA Model
1. Go to: https://console.groq.com/keys
2. Sign up with Google/Email
3. Click "Create API Key"
4. Copy the key (starts with "gsk_...")

### Pinecone API (FREE) - For Vector Database
1. Go to: https://app.pinecone.io/
2. Sign up for free
3. Create a new index named: `jarvis-knowledge`
   - Dimensions: 1536
   - Metric: cosine
4. Copy your API key from Settings
5. Note your environment (e.g., "us-east-1-aws")

## Step 2: Configure the .env File

Open `.env` file and paste your keys:

```
GROQ_API_KEY=gsk_your_key_here
PINECONE_API_KEY=your_pinecone_key_here
PINECONE_ENVIRONMENT=us-east-1-aws
PINECONE_INDEX_NAME=jarvis-knowledge
PORT=3000
```

## Step 3: Start the Server

```bash
npm start
```

You should see:
```
Jarvis AI Assistant running on http://localhost:3000
```

## Step 4: Open the Chatbot

Open your browser and go to:
```
http://localhost:3000
```

## Try These Questions:

- "What is the leave policy?"
- "Tell me about work from home"
- "What are the office timings?"
- "How can I help you today?"

## Troubleshooting

### "Please configure GROQ_API_KEY"
- Make sure you added your Groq API key to the `.env` file
- Restart the server after editing `.env`

### Server not starting
- Make sure you're in the correct directory
- Run: `cd "c:\Users\chand\OneDrive\Desktop\DELIGENT\JARVIS_AI_ASISTANT"`
- Then: `npm start`

### Port already in use
- Close any other servers running on port 3000
- Or change PORT in `.env` to 3001

---

**🎉 Your Jarvis AI is ready to use!**
