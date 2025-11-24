import React, { useState } from 'react';
import { useTodoContext } from '../context/TodoContext';
import styles from './TodoForm.module.css';

export const TodoForm: React.FC = () => {
  const [input, setInput] = useState('');
  const { addTodo } = useTodoContext();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (input.trim()) {
      addTodo(input);
      setInput('');
    }
  };

  return (
    <form className={styles.todoForm} onSubmit={handleSubmit}>
      <input
        type="text"
        className={styles.input}
        placeholder="What needs to be done?"
        value={input}
        onChange={(e) => setInput(e.target.value)}
        autoFocus
      />
      <button type="submit" className={styles.addButton}>
        Add Todo
      </button>
    </form>
  );
};
