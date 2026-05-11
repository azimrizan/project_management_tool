# 🌌 FlowSphere: Enterprise Task Management

FlowSphere is a high-fidelity, enterprise-grade task management platform built for modern development teams. It combines the power of Jira-style project tracking with a sleek, interactive dashboard and integrated AI insights.

---

## 🚀 Quick Start

### 1. Prerequisites
- **Node.js**: v18.x or higher
- **npm**: v9.x or higher

### 2. Installation

Clone the repository and install dependencies for both the client and server:

```bash
# Install Client dependencies
cd client
npm install

# Install Server dependencies (optional for demo)
cd ../server
npm install
```

### 3. Running the Application

You will need two terminal windows to run the full stack:

#### **Terminal 1: Frontend (Client)**
```bash
cd client
npm run dev
```
- **Port:** 5174 (or next available)
- **Tech Stack:** React 19, Vite, Tailwind 4, Zustand, Framer Motion

#### **Terminal 2: Backend (Server)**
```bash
cd server
npm run dev
```
- **Port:** 3001
- **Tech Stack:** Node.js, Express, TSX

---

## 🔐 Demo Credentials

Access the enterprise workspace using these hardcoded credentials:

- **Email:** `alex@flowsphere.com`
- **Password:** `password`

---

## ✨ Key Features

- **🏢 Jira-Like Creation**: Advanced modals for initializing projects with keys, leads, and branding.
- **📋 Kanban Excellence**: Full drag-and-drop board with detailed task drawers and activity logs.
- **📊 Live Analytics**: Real-time charts (Pie, Area, Bar) that reflect actual workspace activity.
- **🤖 AI Assistant**: Integrated AI companion for sprint health analysis and workload suggestions.
- **⚡ Command Palette**: Lightning-fast navigation and actions using `Cmd + K`.
- **💾 Persistent State**: Global state management (Zustand) ensuring your data is never lost across sessions.

---

## 🛠️ Architecture

- **State Management**: Zustand with LocalStorage persistence.
- **Styling**: Tailwind CSS 4.0 (Modern CSS-first approach).
- **Animations**: Framer Motion for high-fidelity transitions.
- **Icons**: Lucide React.
- **Routing**: React Router 7.

---

## 👨‍💻 Development Notes

- **Tailwind 4**: All styles are defined in `client/src/index.css` using the new `@theme` block.
- **Component Design**: Follows a "Glassmorphism" aesthetic with vibrant gradients and dark mode optimization.
