# 🚀 Deploy Now - Step by Step

## ✅ Vercel CLI is Installed!

Now follow these exact steps:

---

## Step 1: Login to Vercel

Run this command:
```bash
vercel login
```

You'll see:
```
Vercel CLI 37.x.x
? Log in to Vercel
```

Choose one of these options:
- **Email** - Enter your email, then check your inbox for verification
- **GitHub** - Login with GitHub account
- **GitLab** - Login with GitLab account
- **Bitbucket** - Login with Bitbucket account

**Recommended**: Use email or GitHub

After verification, you'll see:
```
✓ Success! Email verified
```

---

## Step 2: Deploy to Vercel

Run this command:
```bash
vercel --prod
```

You'll be asked several questions:

### Question 1: Set up and deploy?
```
? Set up and deploy "~/Desktop/review"? [Y/n]
```
**Answer**: Press `Y` or just press Enter

### Question 2: Which scope?
```
? Which scope do you want to deploy to?
```
**Answer**: Select your account (use arrow keys, press Enter)

### Question 3: Link to existing project?
```
? Link to existing project? [y/N]
```
**Answer**: Press `N` or just press Enter (first time deployment)

### Question 4: What's your project's name?
```
? What's your project's name? (review)
```
**Answer**: Type a name like `royal-shourya-reviews` or just press Enter

### Question 5: In which directory is your code located?
```
? In which directory is your code located? ./
```
**Answer**: Just press Enter (use current directory)

### Question 6: Want to modify settings?
```
? Want to modify these settings? [y/N]
```
**Answer**: Press `N` or just press Enter

---

## Step 3: Wait for Deployment

You'll see:
```
🔗  Linked to your-username/project-name
🔍  Inspect: https://vercel.com/...
✅  Production: https://your-project-name.vercel.app [copied to clipboard]
```

**Your app is now LIVE!** 🎉

---

## Step 4: Add Your API Key

### Option A: Via Vercel Dashboard (Recommended)

1. Go to: https://vercel.com/dashboard
2. Click on your project name
3. Click **Settings** tab
4. Click **Environment Variables** in left sidebar
5. Click **Add New** button
6. Fill in:
   - **Name**: `GEMINI_API_KEY`
   - **Value**: `AIzaSyA6C3dAK22APo4v7Z_8Vk4FrOvQm3AIi9I`
   - **Environments**: Check all three (Production, Preview, Development)
7. Click **Save**

### Option B: Via CLI

Run this command:
```bash
vercel env add GEMINI_API_KEY
```

When prompted:
- **Value**: Paste your API key: `AIzaSyA6C3dAK22APo4v7Z_8Vk4FrOvQm3AIi9I`
- **Add to Production?** → `Y`
- **Add to Preview?** → `Y`
- **Add to Development?** → `Y`

---

## Step 5: Redeploy with API Key

After adding the API key, redeploy:
```bash
vercel --prod
```

This time it will be faster (just rebuilding with the new environment variable).

---

## Step 6: Test Your Live Site! 🎉

Visit your live URL (shown in the terminal):
```
https://your-project-name.vercel.app
```

Test:
- ✅ Star rating works
- ✅ Language selector appears
- ✅ Generate review works
- ✅ Copy & redirect to Google works

---

## 🎯 Your Live URLs

After deployment, you'll have:

### Your Review Page:
```
https://your-project-name.vercel.app
```

### Vercel Dashboard:
```
https://vercel.com/dashboard
```

### Deployment Details:
```
https://vercel.com/your-username/your-project-name
```

---

## 📱 Share Your Review Page

Now you can share your live URL:

### Create QR Code:
1. Go to: https://qr-code-generator.com
2. Paste your Vercel URL
3. Download QR code
4. Print and display at your resort

### Share via:
- 💬 WhatsApp: Send link to customers
- 📧 Email: Add to signature
- 📱 Social Media: Post on Facebook, Instagram
- 🖨️ Print: Add to receipts, business cards

---

## 🔧 Common Issues & Solutions

### Issue: "Command not found: vercel"
**Solution**: Vercel CLI is already installed. Try closing and reopening your terminal.

### Issue: "Authentication required"
**Solution**: Run `vercel login` first

### Issue: "API key not found" error on live site
**Solution**: 
1. Make sure you added `GEMINI_API_KEY` in Vercel dashboard
2. Redeploy: `vercel --prod`

### Issue: "Cannot connect to API"
**Solution**: Check Vercel logs: `vercel logs`

### Issue: Reviews not generating
**Solution**: 
1. Check if API key is correct in Vercel dashboard
2. Check Gemini API usage at: https://aistudio.google.com/app/apikey

---

## 🔄 Update Your Live Site

Made changes to your code? Deploy updates:

```bash
vercel --prod
```

That's it! Your changes will be live in ~1 minute.

---

## 📊 Monitor Your Deployment

### View Logs:
```bash
vercel logs
```

### View Deployments:
```bash
vercel ls
```

### Open Dashboard:
```bash
vercel dashboard
```

---

## 🎉 You're Live!

Your AI-powered review generator is now accessible worldwide!

**Next Steps:**
1. ✅ Test your live site thoroughly
2. ✅ Create QR code for your URL
3. ✅ Share with customers
4. ✅ Monitor reviews coming in!

---

## 💡 Pro Tips

### Custom Domain:
Add your own domain in Vercel dashboard:
- Settings → Domains → Add Domain
- Example: `reviews.royalshourya.com`

### Analytics:
View visitor stats in Vercel dashboard:
- Analytics tab shows page views, visitors, etc.

### Monitoring:
Check API usage:
- Vercel: https://vercel.com/dashboard
- Gemini: https://aistudio.google.com/app/apikey

---

**Ready?** Run these commands:

```bash
# 1. Login
vercel login

# 2. Deploy
vercel --prod

# 3. Add API key in dashboard
# 4. Redeploy
vercel --prod
```

Your review generator will be live in 5 minutes! 🚀
