require('dotenv').config();
const { GoogleGenerativeAI } = require('@google/generative-ai');

async function test1000() {
  console.log('Testing with 1000 maxOutputTokens...\n');
  
  const apiKey = process.env.GEMINI_API_KEY;
  const genAI = new GoogleGenerativeAI(apiKey);
  
  try {
    const model = genAI.getGenerativeModel({ 
      model: 'gemini-2.5-flash',
      generationConfig: {
        temperature: 0.95,
        maxOutputTokens: 1000,
      }
    });
    
    const prompt = `Write a detailed Google review (150-200 words) for Royal Shourya Resort. 
    
Rating: 5 stars
Highlights: Excellent service, beautiful location, clean rooms, great food
Customer note: The staff was amazing and very helpful

Write a complete, detailed review as a real customer would. Include specific details about the experience.`;
    
    console.log('Generating review...\n');
    
    const result = await model.generateContent(prompt);
    const response = result.response;
    const text = response.text();
    
    const wordCount = text.trim().split(/\s+/).length;
    
    console.log('✅ Generated Review:');
    console.log('─'.repeat(70));
    console.log(text);
    console.log('─'.repeat(70));
    console.log(`\n📊 Word count: ${wordCount} words`);
    console.log(`📏 Character count: ${text.length} characters`);
    console.log(`🔚 Finish reason: ${response.candidates[0].finishReason}`);
    console.log(`💭 Thoughts tokens: ${response.usageMetadata.thoughtsTokenCount || 0}`);
    console.log(`📝 Output tokens: ${response.usageMetadata.candidatesTokenCount}\n`);
    
  } catch (error) {
    console.error('❌ Error:', error.message);
  }
}

test1000();
