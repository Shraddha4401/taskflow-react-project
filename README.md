# TaskFlow

TaskFlow is a React-based project and team management platform built as a portfolio and interview-preparation project.

## Tech Stack

- React + Vite
- JavaScript ES6+
- React Router
- Redux Toolkit
- TanStack Query
- Axios
- JSON Server
- Bootstrap
- dnd-kit
- Recharts

## Features

- Demo authentication and protected routes
- Dashboard with API-driven statistics
- Projects CRUD
- Tasks search/filter/pagination
- Task status mutations
- Kanban drag and drop
- Team listing
- Redux Toolkit for client state
- TanStack Query for server state, caching and mutations
- Axios API client with request interceptor
- Responsive layout

## Getting Started

Requirements: Node.js 20.19+ or Node.js 22.12+.

Install dependencies:

```bash
npm install
```

Run frontend and mock API together:

```bash
npm run dev
```

Frontend: http://localhost:5173  
API: http://localhost:3001

Demo login:

- Email: demo@taskflow.com
- Password: demo123

## Architecture

Server state is managed with TanStack Query. Client/UI state is managed with Redux Toolkit. Axios provides the API client and JSON Server provides a local REST API for development.

## Note

This is a portfolio/learning project. The authentication is a local demo implementation and is not intended for production security.