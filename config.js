// Business Configuration
// Edit these values to customize for your business

module.exports = {
  // Your business name (shown at top of review page)
  BUSINESS_NAME: "Royal Shourya Resort",
  
  // Type of business (used in AI prompt for context)
  BUSINESS_TYPE: "Resort",
  
  // Your Google Review URL
  // Find this at: Google Business Profile → Get more reviews
  // Format: https://g.page/r/YOUR_PLACE_ID/review
  GOOGLE_REVIEW_URL: "https://g.page/r/Cd21nPf9tKmqEBE/review",
  
  // Optional: URL to your business logo
  LOGO_URL: "",
  
  // Brand color for buttons and accents (hex color)
  BRAND_COLOR: "#4A90D9",
  
  // Optional: Custom experience tags
  // Leave empty [] to use default tags
  CUSTOM_TAGS: [],
  
  // SEO Keywords to include in reviews (for better ranking)
  // These will be naturally incorporated into generated reviews
  SEO_KEYWORDS: [
    "Royal Shourya Resort",
    "best resort",
    "luxury resort",
    "family resort",
    "weekend getaway",
    "vacation destination"
  ],
  
  // Supported languages for review generation
  // Available: english, marathi, hindi, gujarati, tamil, telugu, kannada, bengali
  SUPPORTED_LANGUAGES: ["english", "marathi", "hindi"]
};
