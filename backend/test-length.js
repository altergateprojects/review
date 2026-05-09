require('dotenv').config();
const { GoogleGenerativeAI } = require('@google/generative-ai');

async function testLength() {
  console.log('Testing review length with 300 tokens...\n');
  
  const apiKey = process.env.GEMINI_API_KEY;
  const genAI = new GoogleGenerativeAI(apiKey);
  
  const SYSTEM_PROMPT = `You are a real customer writing a Google review. Your job is to write a detailed, genuine, human-sounding review for a business.

Rules:
- Write in first person, casual but respectful tone
- Vary sentence structure and length each time — never use the same template twice
- Sound like a real person, not a marketer. Use natural phrases.
- Do NOT use overly promotional words like "exceptional", "outstanding", "top-notch" unless it fits very naturally
- Do NOT start every review with "I"
- Keep it between 100–200 words (aim for detailed, helpful reviews)
- Never mention discounts, incentives, or being asked to leave a review
- If rating is 4–5 stars: positive, mention specific details from the tags, describe your experience in detail
- If rating is 3 stars: balanced, polite, constructive with specific examples
- If rating is 1–2 stars: honest but not aggressive, explain what went wrong specifically
- Include specific details about your visit, what you liked or didn't like
- Make it feel authentic and helpful to other customers
- Output ONLY the review text, nothing else`;
  
  try {
    const model = genAI.getGenerativeModel({ 
      model: 'gemini-2.5-flash',
      generationConfig: {
        temperature: 0.95,
        maxOutputTokens: 300,
      }
    });
    
    const prompt = `${SYSTEM_PROMPT}

Write a Google review for a Resort.

Star rating: 5 out of 5
Experience highlights: Excellent Service, Great Quality, Beautiful Location
Customer's own words: The staff was amazing and the rooms were spotless`;
    
    console.log('Generating detailed review...\n');
    
    const result = await model.generateContent(prompt);
    const response = await result.response;
    const text = response.text();
    
    const wordCount = text.trim().split(/\s+/).length;
    
    console.log('✅ Generated Review:');
    console.log('─'.repeat(70));
    console.log(text);
    console.log('─'.repeat(70));
    console.log(`\n📊 Word count: ${wordCount} words`);
    console.log(`📏 Character count: ${text.length} characters\n`);
    
  } catch (error) {
    console.error('❌ Error:', error.message);
  }
}

testLength();
