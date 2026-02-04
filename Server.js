require('dotenv').config();
const express = require("express");
const cors = require("cors");
const Groq = require("groq-sdk");
const { Pinecone } = require("@pinecone-database/pinecone");
const path = require("path");

const app = express();
app.use(cors());
app.use(express.json());
app.use(express.static('public'));

// Initialize Groq client
const groq = new Groq({
  apiKey: process.env.GROQ_API_KEY
});

// Initialize Pinecone client
const pinecone = new Pinecone({
  apiKey: process.env.PINECONE_API_KEY
});

// Knowledge base for the assistant
const knowledge = [
  { q: "leave policy", a: "Employees are entitled to 20 paid leaves per year." },
  { q: "work from home", a: "Employees can work from home 2 days per week." },
  { q: "office timing", a: "Office timing is from 9 AM to 6 PM." },
  { q: "salary structure", a: "Salary is paid on the last working day of each month." },
  { q: "holidays", a: "The company follows national holidays plus 10 optional holidays." }
];

app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

// Enhanced chat endpoint with Groq LLM
app.post("/chat", async (req, res) => {
  try {
    const userQuestion = req.body.message;

    if (!userQuestion) {
      return res.status(400).json({ error: "Message is required" });
    }

    // Check if API key is configured
    if (!process.env.GROQ_API_KEY) {
      // Fallback to simple knowledge base if no API key
      const result = knowledge.find(item =>
        userQuestion.toLowerCase().includes(item.q)
      );
      return res.json({
        reply: result ? result.a : "Please configure GROQ_API_KEY in .env file to use AI features."
      });
    }

    // Search knowledge base for relevant context
    const relevantContext = knowledge
      .filter(item => userQuestion.toLowerCase().includes(item.q))
      .map(item => `Q: ${item.q}\nA: ${item.a}`)
      .join('\n\n');

    // Build context for the LLM
    const systemPrompt = `You are Jarvis, an intelligent AI assistant for an enterprise. You help employees with company policies and information.
${relevantContext ? `\nHere is relevant information from the knowledge base:\n${relevantContext}` : ''}

Provide helpful, concise, and professional responses.`;

    // Call Groq API with LLaMA model
    const completion = await groq.chat.completions.create({
      messages: [
        { role: "system", content: systemPrompt },
        { role: "user", content: userQuestion }
      ],
      model: "llama-3.3-70b-versatile", // Using LLaMA 3.3 70B model
      temperature: 0.7,
      max_tokens: 1024,
    });

    const aiResponse = completion.choices[0]?.message?.content || "I apologize, but I couldn't generate a response.";

    res.json({
      reply: aiResponse,
      model: "llama-3.3-70b-versatile"
    });

  } catch (error) {
    console.error("Error in /chat endpoint:", error.message);
    res.status(500).json({
      error: "An error occurred while processing your request",
      details: error.message
    });
  }
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`Jarvis AI Assistant running on http://localhost:${PORT}`);
}).on('error', (err) => {
  if (err.code === 'EADDRINUSE') {
    console.error(`Port ${PORT} is already in use. Please close other applications or use a different port.`);
  } else {
    console.error('Server error:', err);
  }
  process.exit(1);
});
