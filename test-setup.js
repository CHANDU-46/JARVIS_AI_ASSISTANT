// Test script to verify Jarvis AI setup
require('dotenv').config();

console.log('\n🔍 Checking Jarvis AI Configuration...\n');

const checks = {
  'Groq API Key': process.env.GROQ_API_KEY,
  'Pinecone API Key': process.env.PINECONE_API_KEY,
  'Pinecone Environment': process.env.PINECONE_ENVIRONMENT,
  'Pinecone Index Name': process.env.PINECONE_INDEX_NAME,
  'Port': process.env.PORT || '3000'
};

let allConfigured = true;

for (const [name, value] of Object.entries(checks)) {
  if (value && value !== 'your_groq_api_key_here' && value !== 'your_pinecone_api_key_here' && value !== 'your_pinecone_environment_here') {
    console.log(`✅ ${name}: Configured`);
  } else {
    console.log(`❌ ${name}: NOT configured`);
    allConfigured = false;
  }
}

console.log('\n' + '='.repeat(50));

if (allConfigured) {
  console.log('✅ All configuration complete!');
  console.log('🚀 Run "npm start" to launch Jarvis AI');
} else {
  console.log('⚠️  Please configure missing API keys in .env file');
  console.log('📖 See SETUP_GUIDE.md for instructions');
}

console.log('='.repeat(50) + '\n');

// Test dependencies
console.log('📦 Checking Dependencies...\n');

try {
  require('express');
  console.log('✅ express installed');
} catch (e) {
  console.log('❌ express not installed');
}

try {
  require('groq-sdk');
  console.log('✅ groq-sdk installed');
} catch (e) {
  console.log('❌ groq-sdk not installed');
}

try {
  require('@pinecone-database/pinecone');
  console.log('✅ @pinecone-database/pinecone installed');
} catch (e) {
  console.log('❌ @pinecone-database/pinecone not installed');
}

try {
  require('cors');
  console.log('✅ cors installed');
} catch (e) {
  console.log('❌ cors not installed');
}

console.log('\n' + '='.repeat(50) + '\n');
