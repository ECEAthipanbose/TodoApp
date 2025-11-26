# Todo App

A modern, responsive Todo application built with React and TypeScript.

## Features

- Add, complete, and delete todos
- Filter todos by status (All, Active, Completed)
- Real-time statistics showing active and completed tasks
- Responsive design that works on desktop and mobile
- Beautiful gradient UI with smooth animations
- Type-safe implementation with TypeScript

## Tech Stack

- **React 18** - UI library
- **TypeScript** - Type safety
- **Vite** - Build tool and dev server
- **CSS3** - Styling with modern features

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

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

## Project Structure

```
src/
├── components/
│   ├── TodoInput.tsx    - Input component for adding todos
│   ├── TodoItem.tsx     - Individual todo item component
│   ├── TodoList.tsx     - List container for todos
│   └── TodoFilter.tsx   - Filter and statistics component
├── types/
│   └── Todo.ts          - TypeScript type definitions
├── App.tsx              - Main application component
├── App.css              - Application styles
├── main.tsx             - Application entry point
└── index.css            - Global styles
```

## Usage

1. **Add a todo**: Type your task in the input field and click "Add" or press Enter
2. **Complete a todo**: Click the checkbox next to a todo to mark it as complete
3. **Delete a todo**: Click the × button to remove a todo
4. **Filter todos**: Use the All/Active/Completed buttons to filter your view

## License

MIT
