# Todo App

A modern, responsive Todo application built with React and TypeScript.

## Features

- Add, complete, and delete todos
- Filter todos by status (All, Active, Completed)
- Persistent storage using localStorage
- Clean and modern UI with gradient background
- Fully typed with TypeScript

## Getting Started

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn

### Installation

1. Install dependencies:
```bash
npm install
```

2. Start the development server:
```bash
npm run dev
```

3. Open your browser and navigate to `http://localhost:5173`

## Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

## Tech Stack

- React 18
- TypeScript
- Vite
- CSS3

## Project Structure

```
src/
├── components/
│   ├── TodoInput.tsx    # Input form for adding new todos
│   ├── TodoItem.tsx     # Individual todo item component
│   └── TodoFilter.tsx   # Filter buttons component
├── types/
│   └── todo.ts          # TypeScript interfaces and types
├── App.tsx              # Main application component
├── App.css              # Application styles
└── main.tsx             # Application entry point
```
