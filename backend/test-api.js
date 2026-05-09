require('dotenv').config();
const { GoogleGenerativeAI } = require('@google/generative-ai');

async function testAPI() {
  console.log('Testing Gemini API...\n');
  
  const apiKey = process.env.GEMINI_API_KEY;
  
  if (!apiKey) {
    console.error('❌ GEMINI_API_KEY not found in .env file');
    return;
  }
  
  console.log('✅ API Key found:', apiKey.substring(0, 20) + '...\n');
  
  try {
    const genAI = new GoogleGenerativeAI(apiKey);
    
    // Try different model names
    const modelNames = [
      'gemini-pro',
      'models/gemini-pro',
      'gemini-1.5-pro',
      'gemini-1.5-flash'
    ];
    
    for (const modelName of modelNames) {
      console.log(`\nTrying model: ${modelName}`);
      try {
        const model = genAI.getGenerativeModel({ model: modelName });
        const result = await model.generateContent('Say hello');
        const response = await result.response;
        const text = response.text();
        console.log(`✅ SUCCESS with ${modelName}`);
        console.log(`Response: ${text}\n`);
        break;
      } catch (error) {
        console.log(`❌ Failed with ${modelName}: ${error.message}`);
      }
    }
    
  } catch (error) {
    console.error('\n❌ Error:', error.message);
    
    if (error.message.includes('API key')) {
      console.log('\n⚠️  Your API key might not be valid or enabled.');
      console.log('Please check:');
      console.log('1. Go to https://makersuite.google.com/app/apikey');
      console.log('2. Make sure your API key is active');
      console.log('3. Enable the Generative Language API at:');
      console.log('   https://console.cloud.google.com/apis/library/generativelanguage.googleapis.com');
    }
  }
}

testAPI();
