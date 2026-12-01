# Dialog — Frontend Web App (Aurora Frost)

Frontend client for **Dialog**, a real-time multi-category AI chatbot built with **React 19**, **Vite**, **Redux Toolkit**, **Tailwind CSS v4**, **React Router v7**, and **Socket.io Client**.

**Live App:** [Open Dialog Live on Vercel](https://put-your-vercel-app-url-here.vercel.app) *(replace with your deployed Vercel URL)*

> **Interactive Mermaid Diagrams:** When viewing on GitHub, hover any Mermaid diagram and use the top-right **zoom in / zoom out / pan / reset** controls to inspect the user journeys and state architecture.

---

## Table of Contents

- [Project Overview](#project-overview)
- [Technology Stack](#technology-stack)
- [Folder Structure](#folder-structure)
- [Installation Instructions](#installation-instructions)
- [Environment Variable Configuration](#environment-variable-configuration)
- [User Journey & Auth Flow (Mermaid)](#user-journey--auth-flow-mermaid)
- [Real-Time Chat & History State Flow (Mermaid)](#real-time-chat--history-state-flow-mermaid)
- [Features & UI Highlights](#features--ui-highlights)
- [Deployment Instructions (Vercel)](#deployment-instructions-vercel)

---

## Project Overview

The frontend implements the **Aurora Frost** glassmorphism design system (`LIGHT` & `DARK` modes) and organizes every API/Socket operation cleanly inside Redux Toolkit slices:
- **Authentication Flow:** Register on `/register` (strict client + server validation) → redirect to `/login` → sign in → persistent session across browser refreshes via `/auth/me`.
- **Main Chat Workspace (`/`):**
  - Responsive conversation sidebar (desktop rail + mobile slide-over drawer) with create, open, and delete actions.
  - Model selector (`General`, `Sports`, `Finance`) with a conditional 7-style selector for `General` and `Chat Style: Informative` lock for `Sports` and `Finance`.
  - Real-time Socket.io messaging with typing dots, stop generation button, reconnection sync, Markdown + GFM code/table formatting, copy response button, and persistent thumbs-up/down + optional comment feedback.
- **Profile (`/profile`) & Settings (`/settings`):**
  - Profile page with live image URL preview before saving and account summary.
  - Settings page dedicated exclusively to updating the chatbot display name (`assistantName`).
  - Global Light/Dark `ThemeToggle` in the navbar synced with Redux and MongoDB.

---

## Technology Stack

| Area | Technology |
| --- | --- |
| Framework & Build | React `^19.3.1`, Vite `^8.4.0` |
| State Management | Redux Toolkit `^2.14.0`, React Redux `^9.3.1` |
| Routing | React Router DOM `^7.18.5` |
| Styling | Tailwind CSS `^4.3.5` (`@tailwindcss/vite`) |
| Real-Time & HTTP | `socket.io-client`, `axios` |
| Markdown & Icons | `react-markdown`, `remark-gfm`, `lucide-react`, `react-toastify` |

---

## Folder Structure

```text
frontend/
├── index.html                        # Pre-mount theme script & root mount
├── vercel.json                       # SPA fallback rewrite for Vercel routes
└── src/
    ├── App.jsx                       # Root Backdrop, routes, checkAuth, ToastContainer
    ├── index.css                     # Aurora Frost Tailwind v4 @theme tokens
    ├── components/
    │   ├── ProtectedRoutes.jsx       # Auth check & loading skeleton guard
    │   ├── auth/                     # AuthShell, LoginForm, RegisterForm
    │   ├── chat/                     # Sidebar, ChatHeader, ModelSelector, ChatMessages, AIMessage, UserMessage, MessageFeedback, ChatInput
    │   ├── profile/                  # ProfileForm, ProfileAvatarPreview, AccountInfoCard
    │   ├── settings/                 # AssistantNameForm
    │   └── ui/                       # Backdrop, Button, InputField, ThemeToggle, UserAvatar, Wordmark, glass
    ├── hooks/
    │   └── useChatSocket.js          # Socket.io lifecycle, room joins & reconnection sync
    ├── https/
    │   └── axios.js                  # Configured Axios client + error normalizer
    ├── layouts/
    │   └── DashboardLayout.jsx       # Navbar shell for Dashboard, Profile & Settings
    ├── pages/                        # auth, chat, dashboard, profile, settings
    ├── redux/
    │   ├── store.js                  # Root store combining 5 feature slices
    │   └── slices/                   # authSlice, profileSlice, settingsSlice, chatSlice, feedbackSlice
    ├── services/
    │   └── socket.js                 # Singleton Socket.io client manager
    └── utils/                        # authValidation, chatConstants, theme
```

---

## Installation Instructions

```bash
# 1. Navigate to the frontend directory
cd frontend

# 2. Install dependencies
npm install

# 3. Create your .env file (see placeholders below)
# Windows PowerShell:
New-Item -Path .env -ItemType File

# 4. Start the development server
npm run dev

# 5. Lint or build for production
npm run lint
npm run build
```

---

## Environment Variable Configuration

Create a `.env` file in `frontend/` with the following key and replace the placeholder with your backend URL:

```env
# ============================================================
# API & SOCKET SERVER URL
# ============================================================
VITE_API_URL=put_your_backend_api_url_here
```

Example for local development:

```env
VITE_API_URL=http://localhost:8000
```

Example for production (Render / Railway backend):

```env
VITE_API_URL=https://put-your-backend-domain-here.onrender.com
```

---

## User Journey & Auth Flow (Mermaid)

```mermaid
flowchart TD
    A["User Opens Dialog"] --> B{"JWT Token in localStorage?"}
    B -- No --> C["Redirect to /login"]
    B -- Yes --> D["Dispatch checkAuth (GET /auth/me)"]
    D -- Invalid / Expired --> C
    D -- Valid --> E["Load Chat Workspace (/)"]
    C --> F{"New User?"}
    F -- Yes --> G["Go to /register"]
    G --> H["Submit Valid Name, Email & Password"]
    H --> I["Account Created -> Redirect to /login"]
    I --> J["Sign In on /login"]
    F -- No --> J
    J --> E
    E --> K["Update Profile (/profile)"]
    E --> L["Rename Chatbot (/settings)"]
    E --> M["Switch Light / Dark Theme (Navbar)"]
    E --> N["Chat in General / Sports / Finance"]
```

---

## Real-Time Chat & History State Flow (Mermaid)

```mermaid
sequenceDiagram
    participant UI as React Chat UI
    participant Redux as Redux Slices (chat + feedback)
    participant Socket as Socket.io Client
    participant API as Express + MongoDB Backend

    UI->>Redux: Mount ChatPage -> fetchConversations()
    Redux->>API: GET /conversations
    API-->>Redux: Saved conversations list
    UI->>Socket: Connect with JWT auth.token
    UI->>Redux: Select Model & Chat Style (Sports/Finance lock INFORMATIVE)
    UI->>Socket: Emit chat:send
    Socket-->>Redux: chat:message (USER)
    Socket-->>Redux: chat:typing (true)
    Socket-->>Redux: chat:typing (false) & chat:message (ASSISTANT)
    UI->>Redux: Rate AI Response (Thumbs Up / Down + Comment)
    Redux->>API: POST / PATCH /feedback/:messageId
    API-->>Redux: Saved feedback in feedbackSlice
    Note over UI,API: On page refresh or socket reconnect, active conversation, model, style, messages & ratings restore from MongoDB
```

---

## Features & UI Highlights

- **Strict Redux Separation:** Every `GET`, `POST`, `PATCH`, and `DELETE` call lives inside `src/redux/slices/` (`authSlice`, `profileSlice`, `settingsSlice`, `chatSlice`, `feedbackSlice`).
- **Conditional Model & Style UI:**
  - Selecting **General** displays the 7-option style selector (`Casual`, `Professional`, `Creative`, `Informative`, `Friendly`, `Concise`, `Detailed`).
  - Selecting **Sports** or **Finance** hides the General style dropdown and locks the UI indicator to `Chat Style: Informative`.
- **Error & Reconnection Resilience:**
  - Inline validation + character counter (`4000` max) in `ChatInput`.
  - Theme-aware `react-toastify` notifications (`light` / `dark`).
  - Offline / reconnection badges with one-click `Reconnect` button and automatic MongoDB message resync on reconnect.

---

## Deployment Instructions (Vercel)

1. Push your repository to GitHub.
2. Open [Vercel](https://vercel.com), click **Add New → Project**, and import your repository.
3. Configure project settings:
   - **Root Directory:** `frontend`
   - **Framework Preset:** `Vite`
   - **Build Command:** `npm run build`
   - **Output Directory:** `dist`
4. Add Environment Variable in Vercel Project Settings:
   - `VITE_API_URL` = `https://your-deployed-backend-url`
5. Deploy! ([vercel.json](file:///c:/Users/indra/OneDrive/Documents/AI_CHATBOT/frontend/vercel.json) is already configured so `/login`, `/register`, `/profile`, and `/settings` route cleanly without 404s on refresh.)
6. Copy your Vercel URL into:
   - The **Live App** link at the top of this README.
   - `CLIENT_URL` in your deployed backend's environment variables.
