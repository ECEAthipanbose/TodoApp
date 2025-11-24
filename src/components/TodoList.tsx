import React from 'react';
import { useTodoContext } from '../context/TodoContext';
import { TodoItem } from './TodoItem';
import styles from './TodoList.module.css';

export const TodoList: React.FC = () => {
  const { todos, filter } = useTodoContext();

  const filteredTodos = todos.filter((todo) => {
    if (filter === 'active') return !todo.completed;
    if (filter === 'completed') return todo.completed;
    return true;
  });

  if (filteredTodos.length === 0) {
    return (
      <div className={styles.emptyState}>
        <p className={styles.emptyMessage}>
          {filter === 'completed' && todos.length > 0
            ? 'No completed todos yet'
            : filter === 'active' && todos.length > 0
            ? 'No active todos'
            : 'No todos yet. Add one to get started!'}
        </p>
      </div>
    );
  }

  return (
    <div className={styles.todoList}>
      {filteredTodos.map((todo) => (
        <TodoItem key={todo.id} todo={todo} />
      ))}
    </div>
  );
};
