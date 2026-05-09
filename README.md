# AI-Powered Google Review Generator

A web application that helps business owners collect more Google Reviews by generating unique, human-sounding review text based on customer ratings and experiences.

## Features

- ⭐ Interactive star rating selector
- 🏷️ Experience tags for personalized reviews
- 🤖 AI-powered review generation using Claude API
- 📋 One-click copy and redirect to Google Reviews
- 🎨 Customizable branding per business
- 🛡️ Built-in rate limiting and anti-abuse measures

## Quick Start

### 1. Get Your Google Review Link

1. Go to your Google Business Profile
2. Click "Get more reviews" or search for your business on Google Maps
3. Click on your business → Reviews → "Ask for reviews"
4. Copy the review link (format: `https://g.page/r/YOUR_PLACE_ID/review`)

### 2. Get Your Google Gemini API Key

1. Go to [Google AI Studio](https://makersuite.google.com/app/apikey)
2. Sign in with your Google account
3. Click "Create API Key"
4. Copy the generated API key

### 3. Installation

```bash
# Clone or download this project
cd review-generator

# Install backend dependencies
cd backend
npm install

# Create environment file
cp .env.example .env

# Edit .env with your API key
# GEMINI_API_KEY=your_key_here
```

### 4. Configure Your Business

Edit `config.js` in the root directory:

```javascript
module.exports = {
  BUSINESS_NAME: "Your Business Name",
  BUSINESS_TYPE: "restaurant", // e.g., "pizza restaurant", "hair salon", "auto repair shop"
  GOOGLE_REVIEW_URL: "https://g.page/r/YOUR_PLACE_ID/review",
  LOGO_URL: "", // Optional: URL to your logo image
  BRAND_COLOR: "#4A90D9", // Your brand color
  CUSTOM_TAGS: [] // Optional: override default tags
};
```

### 5. Run Locally

```bash
# Start backend (from backend directory)
npm start

# Open frontend/index.html in your browser
# Or use a local server:
npx serve frontend
```

### 6. Deploy to Vercel (Free)

```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel

# Add your environment variables in Vercel dashboard:
# Settings → Environment Variables → Add GEMINI_API_KEY
```

## Customization

### Custom Experience Tags

Edit `config.js` to add your own tags:

```javascript
CUSTOM_TAGS: [
  "Amazing Food",
  "Quick Service",
  "Friendly Staff",
  "Clean Environment",
  "Great Atmosphere",
  "Good Value"
]
```

### Branding

- Set `LOGO_URL` to your logo image
- Set `BRAND_COLOR` to match your brand
- Modify `frontend/style.css` for advanced styling

## Usage

### For Customers

1. Visit your custom review page
2. Select star rating
3. Optionally select experience tags
4. Optionally add a personal note
5. Click "Generate My Review"
6. Review the AI-generated text
7. Click "Copy & Open Google Reviews"
8. Paste and submit on Google

### For Business Owners

Share your review page link via:
- QR codes on receipts
- WhatsApp messages
- Email signatures
- Social media
- Business cards

## Security & Privacy

- API key stored securely on backend
- Rate limiting: 10 requests per IP per hour
- No customer data is logged or stored
- Honeypot protection against bots

## Tech Stack

- **Frontend**: Vanilla HTML/CSS/JavaScript
- **Backend**: Node.js + Express
- **AI**: Google Gemini API (gemini-1.5-flash)
- **Hosting**: Vercel/Netlify compatible

## Troubleshooting

### "API key not found" error
- Make sure `.env` file exists in backend directory
- Verify `GEMINI_API_KEY` is set correctly
- Restart the backend server

### Reviews sound too similar
- The AI uses high temperature (0.95) for variety
- Each generation is unique due to randomness
- Try regenerating if needed

### Google review link not working
- Verify your Google Business Profile is active
- Make sure the link format is correct
- Test the link manually first

## License

MIT License - feel free to customize for your business!

## Support

For issues or questions, please open an issue on GitHub.
