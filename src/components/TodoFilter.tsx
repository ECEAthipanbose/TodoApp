import React from 'react';
import { useTodoContext } from '../context/TodoContext';
import { FilterType } from '../types';
import styles from './TodoFilter.module.css';

export const TodoFilter: React.FC = () => {
  const { todos, filter, setFilter, clearCompleted } = useTodoContext();

  const activeCount = todos.filter((todo) => !todo.completed).length;
  const completedCount = todos.filter((todo) => todo.completed).length;

  const filters: { label: string; value: FilterType }[] = [
    { label: 'All', value: 'all' },
    { label: 'Active', value: 'active' },
    { label: 'Completed', value: 'completed' },
  ];

  return (
    <div className={styles.filterContainer}>
      <div className={styles.stats}>
        <span className={styles.count}>
          {activeCount} {activeCount === 1 ? 'item' : 'items'} left
        </span>
      </div>

      <div className={styles.filters}>
        {filters.map((f) => (
          <button
            key={f.value}
            className={`${styles.filterButton} ${
              filter === f.value ? styles.active : ''
            }`}
            onClick={() => setFilter(f.value)}
          >
            {f.label}
          </button>
        ))}
      </div>

      <div className={styles.clearSection}>
        {completedCount > 0 && (
          <button className={styles.clearButton} onClick={clearCompleted}>
            Clear completed
          </button>
        )}
      </div>
    </div>
  );
};
