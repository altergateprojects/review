# 🔧 Fix Gemini API Key Issue

## Problem
Your API key is not enabled for the Generative Language API.

## ✅ Solution - Enable the API

### Step 1: Enable Generative Language API

1. **Go to Google Cloud Console**:
   👉 https://console.cloud.google.com/apis/library/generativelanguage.googleapis.com

2. **Select your project** (project number: 452452634606)

3. **Click "ENABLE"** button

4. Wait for it to enable (takes a few seconds)

### Step 2: Verify API Key Restrictions

1. **Go to API Keys page**:
   👉 https://console.cloud.google.com/apis/credentials

2. **Find your API key** (AIzaSyA6C3dAK22APo4v7Z_8Vk4FrOvQm3AIi9I)

3. **Click on the key** to edit it

4. **Under "API restrictions"**:
   - Select "Restrict key"
   - Check ✅ **Generative Language API**
   - Click "Save"

### Alternative: Create a New API Key

If the above doesn't work, create a fresh API key:

1. **Go to Google AI Studio**:
   👉 https://aistudio.google.com/app/apikey

2. **Click "Create API Key"**

3. **Select "Create API key in new project"** or use existing project

4. **Copy the new key**

5. **Replace in `backend/.env`**:
   ```
   GEMINI_API_KEY=your_new_key_here
   ```

## 🧪 Test After Enabling

After enabling the API, run this test:

```bash
cd backend
node test-api.js
```

You should see: ✅ SUCCESS with gemini-pro

Then restart the backend server and try again!

## 📝 Common Issues

### Issue: "API key not valid"
- Make sure you copied the full key
- No extra spaces or characters
- Key should start with `AIza`

### Issue: "404 Not Found"
- API not enabled in Google Cloud Console
- Follow Step 1 above

### Issue: "403 Forbidden"
- API key restrictions are too strict
- Follow Step 2 above

## 🆘 Still Not Working?

Try using the **Google AI Studio** directly to test:
1. Go to https://aistudio.google.com/
2. Try generating text there
3. If it works there, your API key should work in the app

---

**After fixing, restart the backend:**
```bash
# The backend will auto-restart when you save .env
# Or manually restart from the terminal
```
