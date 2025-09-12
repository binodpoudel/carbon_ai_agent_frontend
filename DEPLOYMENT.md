# 🚀 Deploying CarbonAgents Frontend to Vercel

This guide shows you how to deploy your Next.js CarbonAgents frontend to [Vercel](https://vercel.com), connect it to your backend API, and make your app production-ready.

---

## 1. Prerequisites

- GitHub account (for integration)
- Vercel account ([Sign up here](https://vercel.com/signup))
- Your project is pushed to GitHub (e.g. [OmdenaAI/CarbonAgents_frontend](https://github.com/OmdenaAI/CarbonAgents_frontend))
- Your backend API is deployed and publicly accessible (e.g. Vercel, AWS, Render, etc)

---

## 2. Project Setup

- **Check your code:**  
  - Your Next.js app should work locally (`npm run dev` on localhost:3000).
  - API URL should be set via environment variable (recommended) or directly in your code.

---

## 3. Connect to Vercel

### Option A: Import GitHub Repo

1. Go to [Vercel Dashboard](https://vercel.com/dashboard).
2. Click **"Add New..." > "Project"**.
3. Select **"Import GitHub Repository"**.
4. Find/select your repo (e.g. `OmdenaAI/CarbonAgents_frontend`).
5. Click **"Import"**.

### Option B: Manual Deploy

1. If you have no GitHub repo, you can drag-and-drop your folder in Vercel UI.

---

## 4. Configure Build Settings

- **Framework Preset:** Select **Next.js** (should auto-detect).
- **Root Directory:** Leave as default, unless your app is in a subfolder.
- **Build Command:** `npm run build`
- **Output Directory:** `.next`

---

## 5. Environment Variables (API URL, etc)

**Best practice:**  
Expose your backend API URL as an environment variable.

- On Vercel dashboard, go to your project > **Settings > Environment Variables**
- Add:
  - Name: `NEXT_PUBLIC_API_BASE`
  - Value: `https://your-backend-url.com` (replace with your backend API gateway URL)
  - Environment: `Production` (and/or `Preview`)

**In your code, use:**
```js
const API_BASE = process.env.NEXT_PUBLIC_API_BASE;
```
(Replace direct uses of `"https://your-backend-url.com"` with this variable!)

---

## 6. Push & Deploy

- After connecting your repo, Vercel will auto-build and deploy on every push.
- You can trigger a deploy manually from Vercel dashboard.

---

## 7. Check Your Live Site

- After deployment, your app will be live at  
  `https://your-project-name.vercel.app`
- Test all pages (`/dashboard`, `/factors`, `/chat`, `/upload`, etc)
- Make sure API calls work (CORS must be enabled on the backend).

---

## 8. Updating Your App

- Push commits to your GitHub repo → Vercel auto-deploys.
- Change environment variables (API URL, secrets) in Vercel dashboard when needed.

---

## 9. Backend Team Checklist

- Ensure backend API allows requests from your Vercel domain (CORS).
- If using authentication, provide tokens/secrets via env vars.
- Update OpenAPI docs for any endpoint changes.

---

## 10. Troubleshooting

- **API calls failing?**  
  - Check CORS on backend
  - Check API URL in env vars
  - Check Vercel logs for errors
- **Build errors?**  
  - Make sure `npm install` works locally
  - Check for missing dependencies

---

## 11. Useful Links

- [Vercel Documentation (Next.js)](https://vercel.com/docs/frameworks/nextjs)
- [Vercel Environment Variables](https://vercel.com/docs/projects/environment-variables)
- [Next.js Deployment Guide](https://nextjs.org/docs/deployment)

---

## 12. Example .env.local (for local dev)

```env
NEXT_PUBLIC_API_BASE=https://your-backend-url.com
```

---

## 13. Final Checklist

- [x] App runs locally (`npm run dev`)
- [x] API_BASE is set via environment variable
- [x] Repo connected to Vercel
- [x] Environment variable added in Vercel dashboard
- [x] Backend CORS enabled
- [x] All pages tested on live site

---

**Now your CarbonAgents frontend is live and ready for users! 🎉**