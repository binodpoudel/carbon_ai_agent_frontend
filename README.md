# CarbonAgents Frontend

**CarbonAgents Frontend** is a Next.js web application for the [OmdenaAI CarbonAgents project](https://github.com/OmdenaAI/CarbonAgents_frontend).

It enables users to upload documents, query an AI carbon agent, visualize their carbon footprint, and interact with backend APIs.

## Prerequisites

- Node.js >= 18
- npm >= 9
- Python >= 3.8 (for backend)

## Setup

1. **Clone the repository**

   ```bash
   git clone https://github.com/OmdenaAI/CarbonAgents_frontend.git
   cd CarbonAgents_frontend

## 🚀 Tech Stack

- **Next.js** (React)
- **Material-UI (MUI)** for UI
- **Recharts** for charts
- **Fetch API / Axios** for backend requests

---

## 📄 Main Features & Pages

| Route              | Description                               | Backend Endpoint(s) Used         |
|--------------------|-------------------------------------------|----------------------------------|
| `/dashboard`       | Carbon summary, charts, breakdowns        | `POST /agent/query`, chart data  |
| `/factors`         | Emission factors, chart/list breakdown    | `POST /agent/query`              |
| `/upload`          | Upload documents for agent analysis       | `POST /documents/upload`         |
| `/chat`            | AI agent chat UI, ask any question        | `POST /agent/query`              |
| `/login`, `/register` | Authentication pages                   | (Custom or future API-based)     |

## 🔗 Backend API Integration

The frontend connects to the backend via REST API calls.  
**All API endpoints are defined by the [CarbonAgents API Gateway](https://github.com/OmdenaAI/CarbonAgents_API) (see OpenAPI spec).**

**Key endpoints:**
- `POST /agent/query`: Main endpoint for dashboard, factors, chat queries.
- `POST /documents/upload`: Upload user documents for agent analysis.

## Running the Backend

1. Go to the backend directory (update this path if different):

   ```bash
   cd ../CarbonAgents_API
   ```

2. Install Python dependencies:

   ```bash
   pip install -r requirements.txt
   ```

3. Run the backend:

   ```bash
   python main.py
### ⚡ How to Connect

1. **Set your backend API base URL in the frontend:**  
   Set `NEXT_PUBLIC_API_BASE` in your `.env` file (see below).
2. **CORS:**  
   Ensure backend allows requests from your frontend domain.
3. **Authentication:**  
   Add authentication headers if required (see API doc).

## ⚙️ Setup & Development

1. **Clone the repo:**
   ```bash
   git clone https://github.com/OmdenaAI/CarbonAgents_frontend.git
   cd CarbonAgents_frontend
   ```
2. **Install dependencies:**
   ```bash
   npm install
   ```
3. **Configure environment variables:**
   ```bash
   cp .env.example .env
   # Edit .env if your backend runs elsewhere
   ```
4. **Run the frontend:**
   ```bash
   npm run dev
   ```
   Open [http://localhost:3000](http://localhost:3000) in your browser.

5. **(Optional) Start LangGraph locally:**  
   If your workflow involves LangGraph, see its documentation for local startup.  
   (Link or steps can be added here if required.)
## 🧪 Testing & CI/CD

- **Unit Tests:**  
  Written using [Vitest](https://vitest.dev/) and [axios-mock-adapter](https://github.com/ctimmerm/axios-mock-adapter).
  ```bash
  npm run test
  ```

- **Linting:**  
  Managed via ESLint.
  ```bash
  npm run lint
  ```

- **CI/CD:**  
  GitHub Actions (`.github/workflows/ci.yml`) automatically runs lint and unit tests on each PR and push to main/master.


## 🌍 Deployment

- Deploy the frontend to Vercel, Netlify, or your preferred host.
- Update `NEXT_PUBLIC_API_BASE` in your environment for production.
- Ensure CORS is configured for frontend-backend communication.

## 🤝 Collaboration

- **Frontend team:** Update API calls and data handling as per backend changes.
- **Backend team:** Provide sample responses, enable CORS, notify on API changes.
## 📣 Contact & Support

- Create issues in [OmdenaAI/CarbonAgents_frontend](https://github.com/OmdenaAI/CarbonAgents_frontend/issues) for bugs, feature requests, or integration questions.
- Tag the backend team in API-related issues.

