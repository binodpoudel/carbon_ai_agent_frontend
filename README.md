# CarbonAgents Frontend

**CarbonAgents Frontend** is a Next.js web application for the [OmdenaAI CarbonAgents project](https://github.com/OmdenaAI/CarbonAgents_frontend).  
It enables users to upload documents, query an AI carbon agent, visualize their carbon footprint, and interact with backend APIs.

---

## 🚀 Tech Stack

- **Next.js** (React)
- **Material-UI (MUI)** for UI
- **Recharts** for charts
- **Fetch API / Axios** for backend requests

---

## 📄 Main Features & Pages

| Route        | Description                                     | Backend Endpoint(s) Used                   |
|--------------|-------------------------------------------------|--------------------------------------------|
| `/dashboard` | Carbon summary, charts, breakdowns              | `POST /agent/query`, chart data from API   |
| `/factors`   | Emission factors, chart/list breakdown          | `POST /agent/query`                        |
| `/upload`    | Upload documents (PDF, etc.) for agent analysis | `POST /documents/upload`                   |
| `/chat`      | AI agent chat UI, ask any question              | `POST /agent/query`                        |
| `/login`, `/register` | Authentication pages                   | (Custom or future API-based)               |

---

## 🗂️ File Structure

```
CarbonAgents_frontend/
  pages/
    dashboard.js      # Dashboard charts & overview
    factors.js        # Emission factors page
    upload.js         # Document upload UI
    chat.js           # Agent chat page
    login.js          # Login form
    register.js       # Registration form
    _app.js           # Global styles/providers
  components/
    Navbar.js         # Top navigation
    AgentChat.js      # (Optional) Chat widget
  public/
    ...               # Static assets
  package.json
  README.md
```

---

## 🔗 Backend API Integration

The frontend connects to the backend via REST API calls.  
**All API endpoints are defined by the [CarbonAgents API Gateway](https://github.com/OmdenaAI/CarbonAgents_API) (see OpenAPI spec).**

**Key endpoints:**
- `POST /agent/query`: Main endpoint for dashboard, factors, chat queries.
- `POST /documents/upload`: Upload user documents for agent analysis.
- Other endpoints: `/calculate_single`, `/reports/generate`, `/documents/{id}/insights`, etc.

### 🔑 How to Connect

1. **Set your backend API base URL in the frontend:**
   ```js
   const API_BASE = "https://your-backend-url.com"; // Update for production!
   ```
   In each page (e.g. dashboard.js, factors.js, upload.js, chat.js), you’ll see a variable named `API_BASE`.  
   Change this to your deployed backend (e.g. Vercel, AWS, etc).

2. **CORS:**  
   Make sure the backend allows requests from your frontend domain (CORS headers).

3. **Authentication:**  
   If the backend requires authentication (JWT, API key), add the headers to every fetch/axios call:
   ```js
   headers: {
     "Authorization": `Bearer ${token}`,
     "Content-Type": "application/json"
   }
   ```

4. **API request examples:**

   - **Query agent:**
     ```js
     fetch(`${API_BASE}/agent/query`, {
       method: "POST",
       headers: { "Content-Type": "application/json" },
       body: JSON.stringify({ query: "Show my carbon dashboard overview" })
     })
     ```
   - **Upload document:**
     ```js
     const formData = new FormData();
     formData.append("file", file);
     fetch(`${API_BASE}/documents/upload`, { method: "POST", body: formData })
     ```

5. **API response formats:**  
   The frontend expects responses in the format defined by the OpenAPI spec (see backend repo for details).

---

## ⚡ Setup & Development

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Install chart library:**
   ```bash
   npm install recharts
   ```

3. **Run the frontend:**
   ```bash
   npm run dev
   ```
   Open [http://localhost:3000](http://localhost:3000)

4. **Configure API URL:**
   - Update `API_BASE` in all relevant files to match your backend deployment.

---

## 🌍 Deployment

- Deploy the frontend to Vercel, Netlify, or your preferred host.
- Update `API_BASE` to point to the live backend.
- Make sure both backend & frontend are publicly accessible, and CORS is configured.

---

## 🤝 Collaboration with Backend Team

**Backend Team Should:**
- Maintain/update the API endpoints as per the OpenAPI spec.
- Provide sample responses for frontend devs for development and testing.
- Ensure CORS is enabled for frontend requests.
- Notify frontend team of any API changes (endpoint URL, request/response format, authentication).

**Frontend Team Should:**
- Update API calls and data handling as per backend changes.
- Flag any integration issues (e.g. CORS, unexpected response format).
- Share feedback on API usability for UI features.

---

## 🧑‍💻 How Frontend and Backend Communicate

- The frontend sends user requests (via fetch/axios) to backend endpoints.
- Backend processes the request (e.g. document analysis, agent query, calculation) and returns structured JSON.
- The frontend parses the JSON and updates the UI (charts, lists, chat, etc).
- For chat and dashboard, chat history/context can be sent in requests for better agent answers.

---

## 📝 API Endpoints Reference (for Backend Team)

- `POST /agent/query`  
  - Query agent for summary, calculations, recommendations.  
  - Request:  
    ```json
    {
      "query": "Show my carbon dashboard overview",
      "sessionId": "...", // optional
      "documentId": "...", // optional
      "chatHistory": [...], // optional
      "meta": {...} // optional
    }
    ```
  - Response:  
    ```json
    {
      "sessionId": "...",
      "finalAnswer": "...",
      "calculationResults": [{ "name": "...", "value": ... }],
      "recommendations": [{ "id": "...", "text": "..." }],
      "evidence": [],
      "clarifyingQuestions": [],
      "debug": {}
    }
    ```

- `POST /documents/upload`  
  - Upload document for agent analysis.  
  - Request: `multipart/form-data` with file.
  - Response:  
    ```json
    {
      "documentId": "...",
      "sessionId": "...",
      "expiresAt": "..."
    }
    ```

- See [OmdenaAI/CarbonAgents_API](https://github.com/OmdenaAI/CarbonAgents_API) for full OpenAPI definition.

---

## ⭐ Tips

- Keep frontend and backend asynchronous API.
- Use mock data if backend is under development.
- Add error handling for network/API issues.
- Share sample requests/responses for new features.
- Use `.env.local` for environment variables if needed.

---

## 📬 Contact & Support

- Create issues in [OmdenaAI/CarbonAgents_frontend](https://github.com/OmdenaAI/CarbonAgents_frontend) for bugs, feature requests, or integration questions.
- Tag the backend team in API-related issues.
 
 
---

## 🛠️ Developed by

**Binod Poudel**  
*Full Stack Developer – Focused on Frontend Build*

- GitHub: [binodpoudel](https://github.com/binodpoudel)
- LinkedIn: https://www.linkedin.com/in/binod-poudel-a547281b2/
**_Ready to build a smarter carbon footprint platform!_**