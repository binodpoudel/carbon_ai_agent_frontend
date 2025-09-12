# 🚀 How to Deploy CarbonAgents Frontend to Vercel

This guide explains:
- How to deploy your Next.js frontend to Vercel.
- How it works in production.
- How backend and frontend teams coordinate for API integration.

---

## 1. Prerequisites

- Your Next.js frontend code is in a GitHub repo (e.g. [OmdenaAI/CarbonAgents_frontend](https://github.com/OmdenaAI/CarbonAgents_frontend)).
- You have a Vercel account ([sign up here](https://vercel.com/signup)).
- Your backend API (e.g. [OmdenaAI/CarbonAgents_API](https://github.com/OmdenaAI/CarbonAgents_API)) is **deployed** and **publicly accessible** (e.g. on Vercel, AWS, Render, etc).

---

## 2. Connect your repo to Vercel

1. Go to [vercel.com/dashboard](https://vercel.com/dashboard).
2. Click **"Add New... > Project"**.
3. Select **"Import GitHub Repository"**.
4. Find/select your repo (`OmdenaAI/CarbonAgents_frontend`).
5. Click **"Import"**.

---

## 3. Configure Build Settings

- **Framework Preset:** Should auto-detect **Next.js**.
- **Build Command:** `npm run build` (default).
- **Output Directory:** `.next` (default).
- **Root Directory:** Use project root unless code is in a subfolder.

---

## 4. Set Environment Variables

**Best Practice:**  
Expose your backend API base URL as an environment variable.

- In Vercel, go to your project → **Settings > Environment Variables**
- Add:
  - Name: `NEXT_PUBLIC_API_BASE`
  - Value: `https://your-backend-url.com` (replace with your API gateway URL)
  - Environment: `Production` (and/or `Preview`)

**In your frontend code, use:**
```js
const API_BASE = process.env.NEXT_PUBLIC_API_BASE;
```

---

## 5. Deploy

- Vercel will build and deploy your app automatically.
- Your site will be live at `https://your-project-name.vercel.app`.

---

## 6. How It Works After Deployment

### For Frontend Team:
- The frontend app is public.
- All API calls (`/agent/query`, `/documents/upload`, etc) go to the backend URL specified in `NEXT_PUBLIC_API_BASE`.
- You can update code and push to GitHub → Vercel auto-deploys new version.

### For Backend Team:
- The backend API must:
  - Be **publicly accessible**.
  - Have **CORS enabled** for requests from the Vercel domain.
  - Return responses in the format expected by the frontend (see OpenAPI spec).
- If the API changes, **notify frontend team** (e.g. endpoint changes, request/response format).
- Optionally, provide a staging backend for frontend testing.

---

## 7. Coordinating Frontend & Backend

- **API changes:** Backend team documents changes, frontend team updates usage.
- **Environment variables:** Frontend team updates API URL as needed (for staging/prod).
- **Authentication:** If tokens are needed, backend team provides guidance, frontend team adds to requests.
- **Error handling:** Both teams test error cases and loading states.

---

## 8. Updating & Maintaining

- Push changes to your repo → Vercel deploys automatically.
- Update environment variables in Vercel dashboard if backend URL changes.
- Both teams should communicate via GitHub issues, Slack, etc.

---

## 9. Troubleshooting

- **API calls failing?**
  - Check CORS on backend
  - Check API URL in env vars
  - Check Vercel logs for errors
- **Build errors?**
  - Make sure `npm install` works locally
  - Check for missing dependencies

---

## 10. Useful Links

- [Vercel Docs (Next.js)](https://vercel.com/docs/frameworks/nextjs)
- [Vercel Environment Variables](https://vercel.com/docs/projects/environment-variables)
- [Next.js Deployment Guide](https://nextjs.org/docs/deployment)
- [OmdenaAI/CarbonAgents_frontend](https://github.com/OmdenaAI/CarbonAgents_frontend)
- [OmdenaAI/CarbonAgents_API](https://github.com/OmdenaAI/CarbonAgents_API)

---

## 11. Final Checklist

- [x] App runs locally (`npm run dev`)
- [x] API_BASE is set via env variable
- [x] Repo connected to Vercel
- [x] Environment variable added in Vercel dashboard
- [x] Backend CORS enabled
- [x] All pages tested on live site

---

**Now your frontend and backend teams can work together easily, with instant deploys and API integration! 🚀**
