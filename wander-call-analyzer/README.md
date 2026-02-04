# Wander Sites Cold Call Analyzer - Deployment Guide

## What This Is
A tool that analyzes BDR cold calls using AI and provides feedback based on your Wander Sites playbook.

## How It Works
- The app runs entirely in the browser
- Makes direct API calls to Claude (Anthropic's API)
- No backend server needed
- The playbook content is embedded in the code

## Deploy to Vercel (Recommended - Takes 5 minutes)

### Step 1: Sign Up for Vercel
1. Go to https://vercel.com/signup
2. Sign up with your GitHub, GitLab, or Bitbucket account (recommended)
3. Or sign up with email

### Step 2: Install Vercel CLI (Optional but easier)
```bash
npm install -g vercel
```

### Step 3: Deploy

#### Option A: Using Vercel CLI (Easiest)
1. Open terminal/command prompt
2. Navigate to this folder:
   ```bash
   cd wander-call-analyzer
   ```
3. Run:
   ```bash
   vercel
   ```
4. Follow the prompts:
   - Login to Vercel
   - Set up and deploy (just hit Enter for defaults)
5. Done! You'll get a URL like: `https://wander-call-analyzer.vercel.app`

#### Option B: Using Vercel Dashboard (No CLI needed)
1. Zip this entire folder
2. Go to https://vercel.com/new
3. Click "Import Project"
4. Drag and drop the zip file
5. Click "Deploy"
6. Done! You'll get a shareable URL

### Step 4: Share with Your Team
Once deployed, just share the URL with your team. Everyone can access it immediately - no login or setup required.

## Local Development (Optional)

If you want to test locally before deploying:

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Open http://localhost:5173 in your browser
```

## Updating the Tool

If you need to update the playbook content or make changes:

1. Edit the files in the `src` folder
2. Redeploy using the same method above
3. Vercel will automatically update your live site

## Important Notes

- **The tool is free to use** - Vercel's free tier is more than enough for your team
- **No API keys needed** - The app uses the browser-based Claude API access
- **Secure** - All analysis happens through Anthropic's secure API
- **Fast** - Static site loads instantly
- **Mobile-friendly** - Works on phones and tablets

## Troubleshooting

**Problem: "Error analyzing call"**
- Make sure the transcript is pasted correctly
- Check that you have a stable internet connection

**Problem: Deployment failed**
- Make sure all files are in the folder
- Try the CLI method if dashboard method fails

**Problem: Site is slow**
- This is normal for the first visit (cold start)
- Subsequent visits will be instant

## Support

For issues with:
- The tool itself: Contact your dev team
- Vercel deployment: Check https://vercel.com/docs
- Claude API: Check https://docs.anthropic.com

## File Structure
```
wander-call-analyzer/
├── src/
│   ├── App.jsx          # Main application (contains playbook)
│   ├── main.jsx         # Entry point
│   └── index.css        # Styles
├── index.html           # HTML template
├── package.json         # Dependencies
├── vite.config.js       # Build configuration
├── tailwind.config.js   # Styling configuration
└── README.md           # This file
```
