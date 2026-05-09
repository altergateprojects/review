# ✅ Pre-Deployment Checklist

Before deploying your review generator, make sure everything is configured correctly.

## 🔧 Configuration Files

### ✅ config.js
- [ ] Business name is correct: `BUSINESS_NAME: "Royal Shourya Resort"`
- [ ] Business type is set: `BUSINESS_TYPE: "Resort"`
- [ ] Google Review URL is added: `GOOGLE_REVIEW_URL: "https://g.page/r/..."`
- [ ] Logo URL (optional): `LOGO_URL: ""`
- [ ] Brand color: `BRAND_COLOR: "#4A90D9"`
- [ ] SEO keywords are relevant
- [ ] Supported languages are selected

### ✅ backend/.env
- [ ] `GEMINI_API_KEY` is set (will be added in Vercel dashboard)
- [ ] File is in `.gitignore` (already done)

### ✅ .gitignore
- [ ] Contains `node_modules/`
- [ ] Contains `.env`
- [ ] Contains `.DS_Store`

## 🧪 Local Testing

### ✅ Test All Features Locally
- [ ] Star rating selection works
- [ ] Language selector appears and works
- [ ] Tags load based on rating
- [ ] Customer note input works
- [ ] Review generation works (in English)
- [ ] Review generation works (in Marathi/Hindi)
- [ ] Regenerate button works (max 5 times)
- [ ] Copy to clipboard works
- [ ] Google Review link opens correctly
- [ ] Business name appears in reviews
- [ ] SEO keywords appear naturally in reviews

### ✅ Test Different Scenarios
- [ ] 5-star review (positive)
- [ ] 3-star review (balanced)
- [ ] 1-star review (constructive)
- [ ] Review with tags selected
- [ ] Review with customer note
- [ ] Review in different languages

## 🔑 API Keys & Credentials

### ✅ Gemini API Key
- [ ] API key is valid and working
- [ ] API is enabled in Google Cloud Console
- [ ] Free tier limits understood (1,500 requests/day)
- [ ] Key is ready to add to Vercel

### ✅ Google Review Link
- [ ] Link is correct and tested
- [ ] Opens Google review page for your business
- [ ] Format: `https://g.page/r/YOUR_PLACE_ID/review`

## 📦 Dependencies

### ✅ Backend Dependencies
- [ ] All packages installed: `cd backend && npm install`
- [ ] No security vulnerabilities: `npm audit`
- [ ] Server starts locally: `npm start`

### ✅ Frontend Files
- [ ] All HTML/CSS/JS files present
- [ ] No console errors in browser
- [ ] Responsive design works on mobile

## 🌐 Deployment Preparation

### ✅ Vercel Account
- [ ] Vercel account created (free)
- [ ] Email verified
- [ ] Vercel CLI installed: `npm install -g vercel`
- [ ] Logged in: `vercel login`

### ✅ Git Repository (Optional but Recommended)
- [ ] Git initialized: `git init`
- [ ] All files committed
- [ ] GitHub repository created
- [ ] Code pushed to GitHub

## 🎨 Branding & Content

### ✅ Business Information
- [ ] Business name is correct
- [ ] Business type is accurate
- [ ] Logo uploaded (if using)
- [ ] Brand color matches your brand

### ✅ SEO Keywords
- [ ] Keywords are relevant to your business
- [ ] Include location-based keywords
- [ ] Include service-based keywords
- [ ] Business name is in keywords list

### ✅ Languages
- [ ] Correct languages selected for your audience
- [ ] Tested review generation in each language
- [ ] Language names display correctly

## 🔒 Security

### ✅ Environment Variables
- [ ] `.env` file is NOT committed to Git
- [ ] API key is secure
- [ ] No sensitive data in code

### ✅ Rate Limiting
- [ ] Rate limiting is enabled (10 requests/hour per IP)
- [ ] Honeypot fields are in place
- [ ] Input validation is working

## 📱 Post-Deployment Plan

### ✅ Marketing Materials Ready
- [ ] QR code generator link saved
- [ ] WhatsApp message template prepared
- [ ] Email signature updated
- [ ] Social media posts drafted

### ✅ Monitoring Setup
- [ ] Vercel dashboard bookmarked
- [ ] Gemini API dashboard bookmarked
- [ ] Plan to check analytics weekly

## 🚀 Ready to Deploy?

If all items are checked, you're ready to deploy!

### Quick Deploy Command:
```bash
vercel --prod
```

### Or use the deploy script:
```bash
./deploy.sh
```

---

## 📋 Post-Deployment Checklist

After deployment, verify:

- [ ] Live site loads correctly
- [ ] All features work on live site
- [ ] Environment variables are set in Vercel
- [ ] API key is working
- [ ] Reviews generate successfully
- [ ] Mobile responsive design works
- [ ] Google Review link redirects correctly
- [ ] No console errors
- [ ] SSL certificate is active (https://)
- [ ] Custom domain configured (if applicable)

---

## 🎉 Launch Checklist

Ready to share with customers:

- [ ] QR code generated and printed
- [ ] Link shared on WhatsApp
- [ ] Link added to email signature
- [ ] Posted on social media
- [ ] Added to business cards
- [ ] Displayed at checkout/reception
- [ ] Staff trained on how to share link

---

## 📊 Week 1 Monitoring

After launch, monitor:

- [ ] Number of reviews generated
- [ ] API usage (stay within limits)
- [ ] Any error logs
- [ ] Customer feedback
- [ ] Google review count increase

---

**All checked?** You're ready to go live! 🚀

Run: `vercel --prod`
