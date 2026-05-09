require('dotenv').config();
const { GoogleGenerativeAI } = require('@google/generative-ai');

async function testAPI() {
  console.log('Testing Gemini API with different approaches...\n');
  
  const apiKey = process.env.GEMINI_API_KEY;
  
  if (!apiKey) {
    console.error('❌ GEMINI_API_KEY not found in .env file');
    return;
  }
  
  console.log('✅ API Key found:', apiKey.substring(0, 20) + '...\n');
  
  try {
    const genAI = new GoogleGenerativeAI(apiKey);
    
    // Try to list available models first
    console.log('Attempting to list available models...\n');
    
    // Try with gemini-1.5-flash-latest
    const modelNames = [
      'gemini-1.5-flash-latest',
      'gemini-1.5-pro-latest',
      'gemini-pro-latest',
      'gemini-1.0-pro',
      'gemini-1.0-pro-latest'
    ];
    
    for (const modelName of modelNames) {
      console.log(`Trying model: ${modelName}`);
      try {
        const model = genAI.getGenerativeModel({ model: modelName });
        const result = await model.generateContent('Say hello in one word');
        const response = await result.response;
        const text = response.text();
        console.log(`✅ SUCCESS with ${modelName}`);
        console.log(`Response: ${text}\n`);
        console.log(`\n🎉 Use this model name in your code: "${modelName}"\n`);
        return modelName;
      } catch (error) {
        console.log(`❌ Failed: ${error.message.split('\n')[0]}`);
      }
    }
    
    console.log('\n❌ None of the models worked.');
    console.log('\n📋 Please check:');
    console.log('1. API is enabled: https://console.cloud.google.com/apis/library/generativelanguage.googleapis.com');
    console.log('2. Try creating a new API key at: https://aistudio.google.com/app/apikey');
    console.log('3. Make sure you select "Create API key in new project" or use an existing project with billing enabled');
    
  } catch (error) {
    console.error('\n❌ Error:', error.message);
  }
}

testAPI();
