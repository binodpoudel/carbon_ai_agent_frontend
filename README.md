# CarbonAgents Frontend

## Overview

**Carbon Agents** is a platform for uploading, processing, and analyzing environmental/compliance-related documents. It provides a seamless workflow for users to:
- Upload files (such as emissions or compliance documents)
- View document processing status
- Visualize emissions data (charts, cards)
- Monitor compliance status and obligations
- Receive recommendations
- Download generated reports

This platform is split into **two main components**:
- **Frontend:** User interface (Next.js/React)
- **Backend:** API Gateway and processing engine (Python/FastAPI...)
## Prerequisites

- Node.js >= 18
- npm >= 9
- Python >= 3.8 (for backend)
- [Optional] Docker for containerized setup
- npm/yarn (for frontend)

## 🚀 Tech Stack

- **Next.js** (React)
- **Material-UI (MUI)** for UI
- **Recharts** for charts
- **Fetch API / Axios** for backend requests

## 🔗 Backend API Integration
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
3. 
   ```
4. **Run the frontend:**
   ```bash
   npm run dev
   ```
   Open [http://localhost:3000](http://localhost:3000) in your browser.

5. **(Optional) Start LangGraph locally:**  
   If your workflow involves LangGraph, see its documentation for local startup.  
   (Link or steps can be added here if required.)

## How It Works

1. **User uploads a document** via the frontend UI
2. **Backend receives the file**, creates/maintains a company session, and starts processing
3. **Frontend polls backend** for document status and, once processing is complete, fetches:
   - Emissions data (for charts/cards)
   - Compliance status and obligations
   - Recommendations
   - Report download links
4. **All results are displayed in the dashboard** in the relevant sections (Documents, Emissions, Compliance, Recommendations, Reports)

---

## Folder Structure

```
CarbonAgents/
├── frontend/      # Next.js React app (UI)
├── backend/       # FastAPI app (API, processing)
```
### 1. Backend Setup (`backend/`)

#### **Install dependencies**
```bash
cd backend
python -m venv venv
source venv/bin/activate
pip install -r requirements.txt
```

#### **Run the API server**
```bash
uvicorn main:app --reload --host 0.0.0.0 --port 8000
```

#### **API Documentation**
- Open [http://localhost:8000/docs](http://localhost:8000/docs) in your browser for Swagger/OpenAPI docs.

#### ** ConfigureEnvironment Variables**
- Configure `.env` as needed (database credentials, S3/MinIO keys, etc.)
   ```bash
   cp .env.example 
   NEXT_PUBLIC_API_BASE=http://localhost:8000
   # Edit .env if your backend runs elsewhere
---

### 2. Frontend Setup (`frontend/`)

#### **Install dependencies**
```bash
cd frontend
npm install
# or
yarn install
```

#### **Configure API Base URL**
- Create `.env.local` in the `frontend/` directory:
  ```
  NEXT_PUBLIC_API_BASE=http://localhost:8000
  ```

#### **Run the development server**
```bash
npm run dev
# or
yarn dev
```

- Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## API/Platform Flow

1. **Session Management:**  
   - On first visit, frontend calls `POST /company/create` to establish a session (`company_id` cookie).
2. **Document Upload:**  
   - User uploads a file (and selects region/company/country).
   - Frontend sends `POST /documents/upload` with the file and fields.
   - Backend returns a `session_id` for processing.
3. **Status Polling:**  
   - Frontend polls `GET /documents/{session_id}` to check processing status.
4. **Results Fetching:**  
   - When processing completes, frontend fetches:
     - **Emissions data:** (`/sessions/{id}/results`) for cards/charts
     - **Compliance data:** status, obligations table
     - **Recommendations:** best practices, improvements
     - **Reports:** downloadable reports

---

## UI Sections

- **Dashboard:** Overview, quick stats
- **Documents:** Upload and status list
- **Emissions:** Cards (summary), charts (visual breakdowns)
- **Compliance:** Status, obligations table
- **Recommendations:** Automated suggestions
- **Reports:** Download/view generated reports

---

## Development Notes

- **CORS:** If running frontend and backend on different ports, make sure backend enables CORS (see FastAPI docs).
- **File Storage:** Documents are stored in object storage (MinIO/S3); configure storage credentials in backend `.env`.
- **Authentication:** Session is handled with cookies (`company_id`).

---

## Contribution

1. Fork the repo and create a feature branch
2. Make your changes with clear commit messages
3. Push and open a Pull Request (PR)
4. Tag reviewers from the backend or frontend team as appropriate

---

## Troubleshooting

- **"Failed to fetch" errors:** Make sure both backend and frontend are running, and CORS is configured.
- **Session/cookie issues:** Ensure your browser accepts cookies and both servers use the correct addresses.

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



## Contact

- **Backend Lead:** [Flo Caro]
- **Frontend Lead:** [Binod Poudel]
- **General:** [Project Maintainers/Slack/Email]


## 📣 Contact & Support

- Create issues in [OmdenaAI/CarbonAgents_frontend](https://github.com/OmdenaAI/CarbonAgents_frontend/issues) for bugs, feature requests, or integration questions.
- Tag the backend team in API-related issues.



### Features:

1. Robust upload with drag & drop or click
2. Shows upload status and errors
3. "Preview" for images/PDFs (modal), other types open in new tab
4. "Delete" with backend API call and UI update
5.  Company/region/country selection
6.  Polls backend for status
7.  All critical logic is commented

## Backend endpoints required:

1. POST /company/create (for session/cookie)
2. POST /documents/upload (for uploads)
3. GET /documents/:id (for status polling)
4. GET /documents/download/:id (for preview/download)
5. DELETE /documents/:id (for delete)