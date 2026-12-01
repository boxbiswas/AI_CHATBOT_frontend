# 💬 Dialog — Frontend (AI Chatbot Application)

A modern, real-time multi-category AI Chatbot Single-Page Application built with **React 19**, **Vite**, **Tailwind CSS v4**, **Redux Toolkit**, **React Router 7**, and **Socket.io Client**. Designed around the **Aurora Frost** glassmorphism design system, Dialog delivers real-time WebSocket conversations, conditional General/Sports/Finance AI category routing, persistent chatbot personalization, synchronized Light/Dark modes, response feedback ratings, and full MongoDB-backed conversation history.

---

## 🌐 Live & Local Access

| Environment | Platform | URL |
| --- | --- | --- |
| Production Preview | Vercel SPA | https://ai-chatbot-frontend-xi-seven.vercel.app |
| Local Development | Vite Dev Server | http://localhost:5173 |
| Backend API & Socket Server | Express 5 + Socket.io | https://ai-chatbot-backend-y01i.onrender.com |

---

## 📋 Table of Contents

- [🔍 Overview](#-overview)
- [🔄 Interactive System Flowcharts](#-interactive-system-flowcharts)
- [✨ Key Features](#-key-features)
- [🧩 Component Architecture](#-component-architecture)
- [📂 Folder Structure](#-folder-structure)
- [🛠️ Tech Stack](#️-tech-stack)
- [🎨 Design System & Aesthetics](#-design-system--aesthetics)
- [📦 State Management (Redux Toolkit)](#-state-management-redux-toolkit)
- [🗺️ Routing & Navigation](#️-routing--navigation)
- [🚀 Installation & Setup](#-installation--setup)
- [🏗️ Build & Deployment](#️-build--deployment)
- [📜 Available Scripts](#-available-scripts)
- [📦 Dependencies](#-dependencies)
- [🧪 Interactive Walkthrough & Testing Guides](#-interactive-walkthrough--testing-guides)
- [👥 Authors & License](#-authors--license)

---

## 🔍 Overview

**Dialog** provides a clean, distraction-free workspace for real-time AI conversations across specialized domains while persisting user identity, preferences, chat history, and response feedback in MongoDB.

### What It Does

- **Real-Time Socket.io Chat:** Instant message delivery, live typing indicators, mid-stream generation cancellation (`chat:stop`), automatic reconnection handling, and MongoDB resync on reconnect.
- **Three AI Model Categories:**
  - **General:** Supports 7 selectable response styles (`Casual`, `Professional`, `Creative`, `Informative`, `Friendly`, `Concise`, `Detailed`).
  - **Sports:** Locked strictly to `Informative` style (style selector hidden) and rejects unrelated questions on the backend.
  - **Finance:** Locked strictly to `Informative` style (style selector hidden) and rejects unrelated questions on the backend.
- **Persistent Personalization:** Update profile details + avatar URL preview on `/profile`, rename the chatbot display name on `/settings`, and switch Light/Dark mode globally from the navbar.
- **Conversation History & Feedback:** Create, reopen (restoring model category, General chat style, messages, and ratings), and delete conversations; rate AI replies with thumbs up/down and optional written feedback.
- **Aurora Frost Design System:** Frosted three-tier glass surfaces over soft indigo-violet orbs with mirrored Light and Dark CSS variable tokens.

---

## 🔄 Interactive System Flowcharts

> **Interactive Mermaid Diagrams:** Hover any diagram on GitHub and use the top-right **zoom in / zoom out / pan / reset** controls to inspect every step.

### User Journey & Auth Flow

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

### Real-Time Chat & History State Flow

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

## ✨ Key Features

### 🔐 1. Authentication & Session Management
- **Strict Client-Side Anti-Spam Validation:** [authValidation.js](file:///c:/Users/indra/OneDrive/Documents/AI_CHATBOT/frontend/src/utils/authValidation.js) rejects numeric/sequential emails (`123@123.com`, `abcde@...`), numbers/symbols in names, and repeating-character spam (`aaaa bbcccc`).
- **Register → Login Flow:** Creating an account on `/register` never auto-logs in; it redirects to `/login` with the registered email prefilled.
- **Persistent Refresh Sessions:** [App.jsx](file:///c:/Users/indra/OneDrive/Documents/AI_CHATBOT/frontend/src/App.jsx) verifies stored JWTs via `checkAuth` while [ProtectedRoutes.jsx](file:///c:/Users/indra/OneDrive/Documents/AI_CHATBOT/frontend/src/components/ProtectedRoutes.jsx) shows a glass loading skeleton until verified.
- **Axios Interceptors:** [axios.js](file:///c:/Users/indra/OneDrive/Documents/AI_CHATBOT/frontend/src/https/axios.js) attaches `Bearer` tokens + `withCredentials: true`, normalizes network/HTTP errors (`400`, `401`, `403`, `404`, `409`, `429`, `500`, `503`), and clears expired sessions on `401`.

### 💬 2. Real-Time Chat Workspace & Model Routing
- **Conditional Model & Style Controls:** [ModelSelector.jsx](file:///c:/Users/indra/OneDrive/Documents/AI_CHATBOT/frontend/src/components/chat/ModelSelector.jsx) renders `General`, `Sports`, and `Finance` chips. Selecting `General` shows all 7 chat styles; selecting `Sports` or `Finance` hides the style selector and locks `Chat Style: Informative`.
- **Rich Markdown & Copy:** [AIMessage.jsx](file:///c:/Users/indra/OneDrive/Documents/AI_CHATBOT/frontend/src/components/chat/AIMessage.jsx) formats responses with `react-markdown` + `remark-gfm` (code blocks, tables, lists, blockquotes) and a one-click `Copy` button.
- **Composer Guardrails:** [ChatInput.jsx](file:///c:/Users/indra/OneDrive/Documents/AI_CHATBOT/frontend/src/components/chat/ChatInput.jsx) supports `Enter` to send, `Shift+Enter` for newlines, 4000-character limit warnings, disabled send when empty/loading, and a `Stop` button (`chat:stop`) during generation.

### 🗂️ 3. Persistent Conversation History & Reconnection
- **Responsive Sidebar:** [Sidebar.jsx](file:///c:/Users/indra/OneDrive/Documents/AI_CHATBOT/frontend/src/components/chat/Sidebar.jsx) renders a persistent desktop rail and a mobile slide-over drawer.
- **Full History Restoration:** [ConversationList.jsx](file:///c:/Users/indra/OneDrive/Documents/AI_CHATBOT/frontend/src/components/chat/ConversationList.jsx) displays conversation titles, model category badges, and formatted date/time; reopening restores messages, original model category, General chat style, and saved ratings.
- **Reconnection Recovery:** [useChatSocket.js](file:///c:/Users/indra/OneDrive/Documents/AI_CHATBOT/frontend/src/hooks/useChatSocket.js) handles `reconnect_attempt`, `reconnect`, and `reconnect_failed`, showing a `Reconnect` button in [ChatHeader.jsx](file:///c:/Users/indra/OneDrive/Documents/AI_CHATBOT/frontend/src/components/chat/ChatHeader.jsx) and re-fetching MongoDB history on reconnect.

### 👍 4. AI Response Rating & Feedback
- **Inline Rating & Comment Box:** [MessageFeedback.jsx](file:///c:/Users/indra/OneDrive/Documents/AI_CHATBOT/frontend/src/components/chat/MessageFeedback.jsx) renders thumbs up/down buttons and an optional written feedback box under every AI response (`POST` on first rate, `PATCH` on updates).

### 🎨 5. Profile, Chatbot Name & Global Theme Mode
- **Profile (`/profile`):** [ProfileForm.jsx](file:///c:/Users/indra/OneDrive/Documents/AI_CHATBOT/frontend/src/components/profile/ProfileForm.jsx) & [ProfileAvatarPreview.jsx](file:///c:/Users/indra/OneDrive/Documents/AI_CHATBOT/frontend/src/components/profile/ProfileAvatarPreview.jsx) preview pasted image URLs live before saving and display account metadata in [AccountInfoCard.jsx](file:///c:/Users/indra/OneDrive/Documents/AI_CHATBOT/frontend/src/components/profile/AccountInfoCard.jsx).
- **Settings (`/settings`):** [AssistantNameForm.jsx](file:///c:/Users/indra/OneDrive/Documents/AI_CHATBOT/frontend/src/components/settings/AssistantNameForm.jsx) updates **only** the chatbot display name (`assistantName`), keeping it updated across all views and new conversations.
- **Global Theme Toggle:** [ThemeToggle.jsx](file:///c:/Users/indra/OneDrive/Documents/AI_CHATBOT/frontend/src/components/ui/ThemeToggle.jsx) lives in the navbar and persists `LIGHT`/`DARK` to MongoDB via `PATCH /preferences/theme`.

---

## 🧩 Component Architecture

```text
frontend/src/
├── components/
│   ├── auth/
│   │   ├── AuthShell.jsx             # Centered glass auth card + wordmark + theme toggle
│   │   ├── LoginForm.jsx             # Email/password form with validation & loading state
│   │   └── RegisterForm.jsx          # Registration form redirecting to /login on success
│   ├── chat/
│   │   ├── AIMessage.jsx             # Markdown + GFM AI bubble, copy button & feedback
│   │   ├── ChatbotName.jsx           # Live assistantName header display linking to /settings
│   │   ├── ChatHeader.jsx            # Sidebar menu, ChatbotName, connection status, ModelSelector & ThemeToggle
│   │   ├── ChatInput.jsx             # Auto-sizing composer with 4000-char validation & stop button
│   │   ├── ChatMessages.jsx          # Scrollable message thread, empty state & typing dots
│   │   ├── ConversationList.jsx      # Saved MongoDB conversations with title, category, date/time & delete
│   │   ├── MessageFeedback.jsx       # Thumbs up/down & optional written feedback form
│   │   ├── ModelSelector.jsx         # General/Sports/Finance selector + conditional General style select
│   │   ├── NewChatButton.jsx         # Resets active thread without resetting chatbot name
│   │   ├── Sidebar.jsx               # Responsive desktop rail & mobile drawer
│   │   ├── UserMessage.jsx           # Accent user message bubble with avatar
│   │   └── UserProfile.jsx           # Sidebar footer with avatar, profile/settings links & logout
│   ├── profile/
│   │   ├── AccountInfoCard.jsx       # Read-only email, assistantName, theme & timestamps
│   │   ├── ProfileAvatarPreview.jsx  # Live image URL preview with error/loaded feedback
│   │   └── ProfileForm.jsx           # Editable full name & profile picture URL form
│   ├── settings/
│   │   └── AssistantNameForm.jsx     # Current Name, New Name & Save form for chatbot name
│   ├── ui/
│   │   ├── Backdrop.jsx              # Fixed two-orb Aurora Frost gradient backdrop
│   │   ├── Button.jsx                # Shared solid, glass, ghost & danger button variants
│   │   ├── cn.js                     # Class-name join utility
│   │   ├── glass.js                  # glass1, glass2 & glass3 surface recipes
│   │   ├── InputField.jsx            # Glass 2 input with icon, password toggle & error alert
│   │   ├── ThemeToggle.jsx           # Global Light/Dark segmented toggle
│   │   ├── UserAvatar.jsx            # Circular image avatar with initials fallback
│   │   └── Wordmark.jsx              # Dialog brand mark
│   └── ProtectedRoutes.jsx           # Auth & session-check skeleton route guard
├── hooks/
│   └── useChatSocket.js              # Socket.io lifecycle, room join & reconnection MongoDB sync
├── https/
│   └── axios.js                      # Axios client with Bearer interceptor & error normalization
├── layouts/
│   └── DashboardLayout.jsx           # Responsive navbar shell for Dashboard, Profile & Settings
├── pages/
│   ├── auth/
│   │   ├── LoginPage.jsx             # Public /login page
│   │   └── RegisterPage.jsx          # Public /register page
│   ├── chat/
│   │   └── ChatPage.jsx              # Main chat workspace (/)
│   ├── dashboard/
│   │   └── DashboardPage.jsx         # Authenticated summary view (/dashboard)
│   ├── profile/
│   │   └── ProfilePage.jsx           # User profile view (/profile)
│   └── settings/
│       └── SettingsPage.jsx          # Chatbot display name settings (/settings)
├── redux/
│   ├── slices/
│   │   ├── authSlice.js              # /auth/* thunks, user, token & theme sync
│   │   ├── chatSlice.js              # /conversations/* thunks & Socket.io message/typing state
│   │   ├── feedbackSlice.js          # /feedback/* thunks & rating dictionary
│   │   ├── profileSlice.js           # /profile GET & PATCH thunks
│   │   └── settingsSlice.js          # /settings/* & /preferences/theme thunks
│   └── store.js                      # Root Redux store
├── services/
│   └── socket.js                     # Singleton Socket.io client manager
├── utils/
│   ├── authValidation.js             # Name, email, password, URL & assistantName validators
│   ├── chatConstants.js              # Model categories, General styles & label helpers
│   └── theme.js                      # HTML dark class & localStorage theme helpers
├── App.jsx                           # Routes, Backdrop, checkAuth & themed ToastContainer
├── index.css                         # Tailwind CSS v4 @theme tokens & Aurora Frost base styles
└── main.jsx                          # React 19 root mount
```

---

## 📂 Folder Structure

```text
frontend/
├── public/                 # Static favicon and icon assets
├── src/                    # Application source (components, pages, redux, hooks, services, utils)
├── .env                    # Environment configuration (VITE_API_URL)
├── .gitignore              # Git ignore rules
├── DESIGN.md               # Aurora Frost design system specification
├── eslint.config.js        # ESLint flat config
├── index.html              # HTML shell with pre-mount theme script
├── package.json            # Dependencies and npm scripts
├── vercel.json             # Vercel SPA rewrite configuration
└── vite.config.js          # Vite + React + Tailwind v4 configuration
```

---

## 🛠️ Tech Stack

| Technology | Version | Category | Purpose |
| --- | --- | --- | --- |
| React | `^19.3.1` | UI Framework | Component rendering and modern hooks |
| Vite | `^8.4.0` | Build Tool | Fast HMR dev server and production bundler |
| Tailwind CSS | `^4.3.5` | Styling | Utility-first styling via `@tailwindcss/vite` |
| Redux Toolkit | `^2.14.0` | State Store | Feature slices, async thunks, and cross-slice sync |
| React Redux | `^9.3.1` | State Bindings | React bindings for Redux store |
| React Router DOM | `^7.18.5` | Routing | Client-side navigation and protected routes |
| Socket.io Client | `^4.8.4` | Real-Time | Authenticated WebSocket messaging & rooms |
| Axios | `^1.21.1` | HTTP Client | REST API requests with token & error interceptors |
| React Markdown | `^10.1.0` | Formatting | Rich Markdown rendering for AI responses |
| Remark GFM | `^4.0.1` | Markdown Plugin | Tables, task lists, and strikethrough support |
| Lucide React | `^1.73.0` | Icons | Consistent 1.75px outline SVG icons |
| React Toastify | `^11.2.0` | Notifications | Theme-synced toast feedback alerts |

---

## 🎨 Design System & Aesthetics

Dialog implements the **Aurora Frost** glassmorphism system defined in [DESIGN.md](file:///c:/Users/indra/OneDrive/Documents/AI_CHATBOT/frontend/DESIGN.md):

| Token | Light Mode | Dark Mode | Usage |
| --- | --- | --- | --- |
| `bg-1` / `bg-2` | `#E6ECFF` / `#F3EEFF` | `#0B1020` / `#1A1440` | Fixed backdrop gradient |
| `accent` | `#5B6CFF` | `#8B9BFF` | Primary actions, active chips, user bubble |
| `text` / `text-sub` | `#1B2250` / `#5A6390` | `#EAF0FF` / `#A3AEDB` | Body text and secondary metadata |
| `glass` | `rgba(255,255,255,0.55)` | `rgba(255,255,255,0.07)` | Cards, sidebar, header, AI bubbles (`glass1`) |
| `glass-inset` | `rgba(255,255,255,0.45)` | `rgba(255,255,255,0.05)` | Form inputs, search, inline feedback (`glass2`) |
| `glass-strong` | `rgba(255,255,255,0.78)` | `rgba(255,255,255,0.12)` | Mobile drawer, floating overlays (`glass3`) |
| `success` / `warning` / `danger` | `#1E8E5A` / `#B7791F` / `#D13B4E` | `#5FD39B` / `#F2C46B` / `#FF8A98` | Status badges, validation & error alerts |

---

## 📦 State Management (Redux Toolkit)

Every `GET`, `POST`, `PATCH`, and `DELETE` operation lives inside five dedicated slices in `frontend/src/redux/slices/`:

1. **`authSlice.js`** — `user`, `token`, `isAuthenticated`, `authChecking`, `themePreference`, `loading`, `error`; thunks: `registerUser`, `loginUser`, `logoutUser`, `checkAuth` (syncs `user` when `profileSlice` or `settingsSlice` resolves).
2. **`profileSlice.js`** — `loading`, `error`; thunks: `fetchProfile` (`GET /profile`), `updateProfile` (`PATCH /profile`).
3. **`settingsSlice.js`** — `loading`, `themeSaving`, `error`; thunks: `fetchSettings` (`GET /settings`), `updateAssistantName` (`PATCH /settings/assistant-name`), `updateThemePreference` (`PATCH /preferences/theme`).
4. **`chatSlice.js`** — `activeConversationId`, `selectedModel`, `selectedChatStyle`, `conversations`, `messages`, `historyLoading`, `messagesLoading`, `loading`, `socketStatus`, `error`; thunks: `fetchConversations`, `fetchConversationMessages`, `updateConversationSettings`, `deleteConversation`.
5. **`feedbackSlice.js`** — `byMessageId`, `savingByMessageId`, `error`; thunks: `fetchMessageFeedback` (`GET /feedback/:messageId`), `submitMessageFeedback` (`POST` / `PATCH /feedback/:messageId`).

---

## 🗺️ Routing & Navigation

| Path | Page Component | Auth Required | Description |
| --- | --- | --- | --- |
| `/login` | `LoginPage.jsx` | ❌ | Public sign-in page; redirects to `/` if authenticated |
| `/register` | `RegisterPage.jsx` | ❌ | Public registration page; redirects to `/login` after signup |
| `/` | `ChatPage.jsx` | ✅ | Main real-time AI chat workspace with sidebar & model controls |
| `/dashboard` | `DashboardPage.jsx` | ✅ | Account summary card with quick links to Profile & Settings |
| `/profile` | `ProfilePage.jsx` | ✅ | Editable full name, live profile image URL preview & account info |
| `/settings` | `SettingsPage.jsx` | ✅ | Chatbot display name customization (`Current name`, `New name`, `Save`) |
| `*` | `Navigate` | — | Redirects to `/` when signed in or `/login` when signed out |

---

## 🚀 Installation & Setup

### Prerequisites
- **Node.js:** v18.x or higher
- **npm:** v9.x or higher
- **Backend Server:** Dialog Express + Socket.io backend running

### Step-by-Step Instructions

```bash
# 1. Navigate to the frontend directory
cd frontend

# 2. Install dependencies
npm install

# 3. Create a .env file in frontend/ with your backend URL
VITE_API_URL=put_your_backend_api_url_here

# 4. Start local development server with Vite HMR
npm run dev
```

---

## 🏗️ Build & Deployment

### Production Build

```bash
npm run build
```

Generates optimized static assets inside `frontend/dist/`.

### Deploying to Vercel

1. Import your repository in [Vercel](https://vercel.com) and set **Root Directory** to `frontend`.
2. Select **Framework Preset:** `Vite` (`npm run build` → `dist`).
3. Add the environment variable:
   - `VITE_API_URL=put_your_deployed_backend_url_here`
4. Deploy — [vercel.json](file:///c:/Users/indra/OneDrive/Documents/AI_CHATBOT/frontend/vercel.json) rewrites all client routes cleanly to `/index.html`:

```json
{
  "rewrites": [
    {
      "source": "/(.*)",
      "destination": "/index.html"
    }
  ]
}
```

---

## 📜 Available Scripts

| Command | Action |
| --- | --- |
| `npm run dev` | Starts Vite development server with HMR |
| `npm run build` | Compiles production bundle into `dist/` |
| `npm run preview` | Serves the production build locally for inspection |
| `npm run lint` | Runs ESLint across all frontend source files |

---

## 📦 Dependencies

```json
{
  "dependencies": {
    "@reduxjs/toolkit": "^2.14.0",
    "@tailwindcss/vite": "^4.3.5",
    "axios": "^1.21.1",
    "lucide-react": "^1.73.0",
    "react": "^19.3.1",
    "react-dom": "^19.3.1",
    "react-markdown": "^10.1.0",
    "react-redux": "^9.3.1",
    "react-router-dom": "^7.18.5",
    "react-toastify": "^11.2.0",
    "remark-gfm": "^4.0.1",
    "socket.io-client": "^4.8.4",
    "tailwindcss": "^4.3.5"
  },
  "devDependencies": {
    "@eslint/js": "^10.0.1",
    "@types/react": "^19.3.0",
    "@types/react-dom": "^19.3.0",
    "@vitejs/devtools": "^0.8.3",
    "@vitejs/devtools-rolldown": "^0.8.3",
    "@vitejs/devtools-vite": "^0.8.3",
    "@vitejs/plugin-react": "^6.3.0",
    "eslint": "^10.15.0",
    "eslint-plugin-react-hooks": "^7.1.1",
    "eslint-plugin-react-refresh": "^0.5.8",
    "globals": "^17.14.0",
    "vite": "^8.4.0"
  }
}
```

---

## 🧪 Interactive Walkthrough & Testing Guides

1. **Authentication:** Register on `/register` (verify spam inputs like `aaaa` or `123@123.com` are rejected), confirm redirect to `/login`, sign in, refresh the browser, and verify persistent login.
2. **Profile (`/profile`):** Paste an image URL, verify live preview before saving, save, refresh, and confirm persistence.
3. **Chatbot Name (`/settings`):** Change the chatbot display name, save, refresh, and verify the new name appears in `ChatHeader`, `AIMessage`, and `ChatInput` (and persists on `New chat`).
4. **Theme Mode:** Switch `Light` / `Dark` from the navbar toggle, refresh, and re-login to confirm MongoDB persistence.
5. **General Mode:** Test all 7 chat styles (`Casual`, `Professional`, `Creative`, `Informative`, `Friendly`, `Concise`, `Detailed`).
6. **Sports & Finance Modes:** Verify the General style dropdown disappears (`Chat Style: Informative` shown), sports/finance questions are answered, and unrelated questions return the fixed rejection messages.
7. **Real-Time Chat & History:** Send messages without refresh, test `Stop`, reopen saved conversations (verifying restored model category, General style, messages, and ratings), and delete a conversation.
8. **Feedback:** Click thumbs up/down, submit optional written feedback, update the rating, and reload to confirm persistence.

---

## 👥 Authors & License

Dialog Development Team · License: ISC
