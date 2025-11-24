# Todo App

A professional, feature-rich Todo application built with React, TypeScript, and Vite. This app provides a clean and intuitive interface for managing your daily tasks with persistence using localStorage.

## Features

- **Add Todos**: Quickly add new tasks with a simple form interface
- **Edit Todos**: Double-click any todo to edit it inline
- **Complete Todos**: Mark tasks as done with checkbox toggles
- **Delete Todos**: Remove unwanted tasks
- **Filter Tasks**: View all, active, or completed todos
- **Clear Completed**: Bulk delete all completed tasks
- **LocalStorage Persistence**: Your todos are saved automatically and persist across browser sessions
- **Responsive Design**: Works seamlessly on desktop, tablet, and mobile devices
- **Professional Styling**: Modern UI with smooth animations and transitions
- **TypeScript**: Full type safety throughout the application
- **Component-Based Architecture**: Clean, modular code structure

## Tech Stack

- **React 18**: Modern React with hooks
- **TypeScript**: Type-safe development
- **Vite**: Fast build tool and dev server
- **CSS Modules**: Scoped styling for components
- **Context API**: Global state management

## Project Structure

```
src/
├── components/          # React components
│   ├── TodoForm.tsx    # Input form for adding todos
│   ├── TodoItem.tsx    # Individual todo item with edit/delete
│   ├── TodoList.tsx    # List of todos with filtering
│   └── TodoFilter.tsx  # Filter tabs and stats
├── context/            # React context
│   └── TodoContext.tsx # Global todo state management
├── types/              # TypeScript definitions
│   └── index.ts        # Type interfaces
├── utils/              # Utility functions
│   └── localStorage.ts # LocalStorage helper functions
├── App.tsx             # Main app component
├── main.tsx            # App entry point
└── index.css           # Global styles
```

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

3. Open your browser and navigate to the URL shown in the terminal (usually `http://localhost:5173`)

### Build for Production

```bash
npm run build
```

The production-ready files will be in the `dist` directory.

### Preview Production Build

```bash
npm run preview
```

## Usage

1. **Adding a Todo**: Type your task in the input field and click "Add Todo" or press Enter
2. **Completing a Todo**: Click the checkbox next to any todo to mark it as complete
3. **Editing a Todo**: Double-click on any todo text to edit it inline
4. **Deleting a Todo**: Click the red delete button (×) on any todo
5. **Filtering Todos**: Use the All/Active/Completed buttons to filter your view
6. **Clearing Completed**: Click "Clear completed" to remove all completed todos at once

## Key Features Explained

### State Management
The app uses React Context API for global state management, making todo operations accessible throughout the component tree without prop drilling.

### Data Persistence
All todos are automatically saved to browser localStorage, so your tasks persist even after closing the browser.

### Type Safety
TypeScript ensures type safety across the application, catching potential errors during development and providing better IDE support.

### Responsive Design
The app is fully responsive with breakpoints for mobile, tablet, and desktop views.

## Component Breakdown

- **App.tsx**: Main application container with layout
- **TodoProvider**: Context provider for state management
- **TodoForm**: Handles new todo input
- **TodoList**: Renders filtered list of todos
- **TodoItem**: Individual todo with edit, complete, and delete functionality
- **TodoFilter**: Filter controls and statistics display

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## License

MIT

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.
