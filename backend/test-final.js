require('dotenv').config();
const { GoogleGenerativeAI } = require('@google/generative-ai');

async function testFinal() {
  console.log('Testing gemini-2.5-flash model...\n');
  
  const apiKey = process.env.GEMINI_API_KEY;
  const genAI = new GoogleGenerativeAI(apiKey);
  
  try {
    const model = genAI.getGenerativeModel({ 
      model: 'gemini-2.5-flash',
      generationConfig: {
        temperature: 0.95,
        maxOutputTokens: 200,
      }
    });
    
    const prompt = `You are a real customer writing a Google review. Write a short, genuine review for a pizza restaurant.

Star rating: 5 out of 5
Experience highlights: Great Quality, Fast Service
Customer's own words: The pasta was amazing

Write ONLY the review text, 40-90 words.`;
    
    console.log('Generating review...\n');
    
    const result = await model.generateContent(prompt);
    const response = await result.response;
    const text = response.text();
    
    console.log('✅ SUCCESS!\n');
    console.log('Generated Review:');
    console.log('─'.repeat(50));
    console.log(text);
    console.log('─'.repeat(50));
    console.log('\n🎉 Your API is working perfectly!\n');
    
  } catch (error) {
    console.error('❌ Error:', error.message);
  }
}

testFinal();
