import React from 'react';
import { TodoProvider } from './context/TodoContext';
import { TodoForm } from './components/TodoForm';
import { TodoList } from './components/TodoList';
import { TodoFilter } from './components/TodoFilter';
import styles from './App.module.css';

const App: React.FC = () => {
  return (
    <TodoProvider>
      <div className={styles.app}>
        <div className={styles.container}>
          <header className={styles.header}>
            <h1 className={styles.title}>Todo App</h1>
            <p className={styles.subtitle}>Stay organized and productive</p>
          </header>

          <main className={styles.main}>
            <TodoForm />
            <TodoList />
            <TodoFilter />
          </main>

          <footer className={styles.footer}>
            <p>Double-click to edit a todo</p>
          </footer>
        </div>
      </div>
    </TodoProvider>
  );
};

export default App;
