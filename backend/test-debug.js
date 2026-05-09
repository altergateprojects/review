require('dotenv').config();
const { GoogleGenerativeAI } = require('@google/generative-ai');

async function testDebug() {
  console.log('Debugging review generation...\n');
  
  const apiKey = process.env.GEMINI_API_KEY;
  const genAI = new GoogleGenerativeAI(apiKey);
  
  try {
    const model = genAI.getGenerativeModel({ 
      model: 'gemini-2.5-flash',
      generationConfig: {
        temperature: 0.95,
        maxOutputTokens: 300,
      }
    });
    
    const prompt = `Write a detailed Google review (150-200 words) for a resort. 
    
Rating: 5 stars
Highlights: Excellent service, beautiful location, clean rooms
Customer note: The staff was amazing

Write a complete, detailed review as a real customer would.`;
    
    console.log('Generating review...\n');
    
    const result = await model.generateContent(prompt);
    const response = result.response;
    
    console.log('Full response object:');
    console.log(JSON.stringify(response, null, 2));
    
    const text = response.text();
    const wordCount = text.trim().split(/\s+/).length;
    
    console.log('\n✅ Generated Text:');
    console.log('─'.repeat(70));
    console.log(text);
    console.log('─'.repeat(70));
    console.log(`\n📊 Word count: ${wordCount} words`);
    
  } catch (error) {
    console.error('❌ Error:', error.message);
    console.error('Full error:', error);
  }
}

testDebug();
