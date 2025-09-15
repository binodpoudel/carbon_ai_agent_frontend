# CarbonAgents Frontend

**CarbonAgents Frontend** is a Next.js web application for the [OmdenaAI CarbonAgents project](https://github.com/OmdenaAI/CarbonAgents_frontend).  
It enables users to upload documents, query an AI carbon agent, visualize their carbon footprint, and interact with backend APIs.

## 🚀 Tech Stack

- **Next.js** (React)
- **Material-UI (MUI)** for UI
- **Recharts** for charts
- **Fetch API / Axios** for backend requests

## 📄 Main Features & Pages

| Route        | Description                                     | Backend Endpoint(s) Used                   |
|--------------|-------------------------------------------------|--------------------------------------------|
| `/dashboard` | Carbon summary, charts, breakdowns              | `POST /agent/query`, chart data from API   |
| `/factors`   | Emission factors, chart/list breakdown          | `POST /agent/query`                        |
| `/upload`    | Upload documents (PDF, etc.) for agent analysis | `POST /documents/upload`                   |
| `/chat`      | AI agent chat UI, ask any question              | `POST /agent/query`                        |
| `/login`, `/register` | Authentication pages                   | (Custom or future API-based)               |

## 🗂️ File Structure

```
CarbonAgents_frontend/
  pages/
    dashboard.js
    factors.js
    upload.js
    chat.js
    login.js
    register.js
    _app.js
  components/
    Navbar.js
    AgentChat.js
  public/
    ...
  styles/
  tests/
  utils/
  package.json
  README.md
  .eslintrc.json
  .github/
    workflows/
      ci.yml
```

## 🔗 Backend API Integration

The frontend connects to the backend via REST API calls.  
**All API endpoints are defined by the [CarbonAgents API Gateway](https://github.com/OmdenaAI/CarbonAgents_API) (see OpenAPI spec).**

**Key endpoints:**
- `POST /agent/query`: Main endpoint for dashboard, factors, chat queries.
- `POST /documents/upload`: Upload user documents for agent analysis.

### ⚡ How to Connect

1. **Set your backend API base URL in the frontend:**  
   Update the `API_BASE` variable in relevant files.
2. **CORS:**  
   Ensure backend allows requests from your frontend domain.
3. **Authentication:**  
   Add authentication headers if required.

---

## ⚙️ Setup & Development

1. **Install dependencies:**
   ```bash
   npm install
   ```
2. **Run the frontend:**
   ```bash
   npm run dev
   ```
   Open [http://localhost:3000](http://localhost:3000)
3. **Configure API URL:**  
   Update `API_BASE` in all relevant files.


## 🧪 Testing & CI/CD

- Unit tests are written using [Vitest](https://vitest.dev/) and [axios-mock-adapter](https://github.com/ctimmerm/axios-mock-adapter) to mock external API calls.
- Linting is managed via ESLint.
- GitHub Actions (`.github/workflows/ci.yml`) automatically runs lint and unit tests on each PR and push to main/master.
## 🌍 Deployment

- Deploy the frontend to Vercel, Netlify, or your preferred host.
- Update `API_BASE` to point to the live backend.
- Make sure CORS is configured for frontend-backend communication.

## 🤝 Collaboration

- Frontend team: Update API calls and data handling as per backend changes.
- Backend team: Provide sample responses, enable CORS, notify on API changes.

## 📣 Contact & Support

- Create issues in [OmdenaAI/CarbonAgents_frontend](https://github.com/OmdenaAI/CarbonAgents_frontend) for bugs, feature requests, or integration questions.
- Tag the backend team in API-related issues.


