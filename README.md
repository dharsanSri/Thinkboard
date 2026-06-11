# 🧠 ThinkBoard

ThinkBoard is a premium, modern, and highly responsive note-taking, task management, and brainstorming dashboard application. It is designed to offer a seamless workflow for organizing ideas, tasks, and notes, featuring a sleek dark-themed interface, visual board layouts, a keyboard-accessible Command Palette, and an interactive mock AI Assistant.

---

## 🚀 Key Features

- **📊 Modern Dashboard View**: Get a high-level summary of your workspace, including total notes, categorized ideas vs. tasks, and system health status.
- **✨ Animated Kanban-style Board**: A responsive board to view, search, and manage your notes.
- **🎯 Command Palette (Ctrl+K / Cmd+K)**: Instant keyboard-driven navigation and operations to keep your hands on the keyboard.
- **🤖 ThinkBoard AI Assistant**: A mock AI assistant panel to query, summarize, and outline connections between your notes.
- **⚡ Async FastAPI Backend**: A high-performance Python backend built with FastAPI, utilizing `Motor` for asynchronous MongoDB integration.
- **🎨 Sleek Dark Aesthetics**: A beautiful, premium interface powered by Tailwind CSS v4, Framer Motion, and Lucide React icons.

---

## 🛠️ Technology Stack

| Component | Technology | Description |
| :--- | :--- | :--- |
| **Frontend** | React 19 + Vite | Next-generation single-page app frontend |
| **Styling** | Tailwind CSS v4 + Framer Motion | Modern utility-first CSS styling and rich micro-animations |
| **Backend** | FastAPI | High-performance Python ASGI web framework |
| **Database** | MongoDB + Motor | Scalable document store with asynchronous Python driver |
| **Icons** | Lucide React | High-quality vector icons |

---

## 📂 Project Structure

```text
Mern-Thinkboard/
├── backend/
│   ├── src/
│   │   ├── config/          # Database connection setup
│   │   ├── controllers/     # Route logic handlers
│   │   ├── models/          # Pydantic schemas / models
│   │   ├── routes/          # API endpoint routes
│   │   ├── .env.example     # Template for backend configuration
│   │   └── main.py          # Backend entrypoint (FastAPI)
│   ├── requirements.txt     # Python backend dependencies
│   └── node_backup/         # Node.js backend legacy backup
└── frontend/
    ├── public/              # Static public assets
    ├── src/
    │   ├── components/      # UI components (Dashboard, Sidebar, Header, Board, etc.)
    │   ├── App.jsx          # Frontend entry point
    │   ├── index.css        # Main stylesheet
    │   └── utils.js         # Tailwind class merging utility
    ├── package.json         # Node.js dependencies & scripts
    └── vite.config.js       # Vite configuration
```

---

## 🔧 Getting Started

### Prerequisites

Ensure you have the following installed on your machine:
- **Python 3.8+**
- **Node.js 18+** & npm
- **MongoDB** (Local instance or MongoDB Atlas account)

---

### 1. Setup the Backend

1. Navigate to the `backend` directory:
   ```bash
   cd backend
   ```

2. Create and activate a Python virtual environment:
   ```bash
   # On Windows
   python -m venv venv
   venv\Scripts\activate

   # On macOS/Linux
   python3 -m venv venv
   source venv/bin/activate
   ```

3. Install the required Python dependencies:
   ```bash
   pip install -r requirements.txt
   ```

4. Set up environment variables:
   - Copy `src/.env.example` to `src/.env`:
     ```bash
     copy src\.env.example src\.env   # On Windows
     cp src/.env.example src/.env     # On macOS/Linux
     ```
   - Open `src/.env` and replace placeholders with your actual **MongoDB connection string** and **Port**.

5. Run the FastAPI development server:
   ```bash
   python src/main.py
   ```
   *The API will start running at [http://127.0.0.1:5001](http://127.0.0.1:5001).*

---

### 2. Setup the Frontend

1. Open a new terminal and navigate to the `frontend` directory:
   ```bash
   cd frontend
   ```

2. Install the frontend dependencies:
   ```bash
   npm install
   ```

3. Run the frontend development server:
   ```bash
   npm run dev
   ```
   *The frontend application will be hosted locally, typically at [http://localhost:5173](http://localhost:5173).*

---

## 🌐 API Endpoints Reference

The FastAPI backend exposes the following RESTful API endpoints for managing notes:

- **`GET /`**: Welcome message checking API availability.
- **`GET /api/notes/`**: Fetch all notes from MongoDB (sorted by last updated).
- **`POST /api/notes/`**: Create a new note.
- **`PUT /api/notes/{id}`**: Update an existing note's title and content.
- **`DELETE /api/notes/{id}`**: Delete a note by its ID.

---

> [!NOTE]
> The backend default port is set to `5001`, and the frontend communicates directly with `http://localhost:5001/api/notes`. If you decide to host the backend elsewhere or change the port, update the `API_BASE` variable inside [App.jsx](file:///c:/Users/Sridharshan/Documents/Mern-Thinkbaord/frontend/src/App.jsx).
