require('dotenv').config();
const https = require('https');

async function testRestAPI() {
  const apiKey = process.env.GEMINI_API_KEY;
  
  console.log('Testing Gemini API via REST...\n');
  console.log('API Key:', apiKey.substring(0, 20) + '...\n');
  
  // Try to list models first
  const listUrl = `https://generativelanguage.googleapis.com/v1beta/models?key=${apiKey}`;
  
  console.log('Fetching available models...\n');
  
  https.get(listUrl, (res) => {
    let data = '';
    
    res.on('data', (chunk) => {
      data += chunk;
    });
    
    res.on('end', () => {
      console.log('Status Code:', res.statusCode);
      
      if (res.statusCode === 200) {
        const models = JSON.parse(data);
        console.log('\n✅ Available models:\n');
        
        if (models.models) {
          models.models.forEach(model => {
            console.log(`  - ${model.name}`);
            if (model.supportedGenerationMethods) {
              console.log(`    Methods: ${model.supportedGenerationMethods.join(', ')}`);
            }
          });
        }
      } else {
        console.log('\n❌ Error Response:');
        console.log(data);
      }
    });
  }).on('error', (err) => {
    console.error('❌ Request Error:', err.message);
  });
}

testRestAPI();
