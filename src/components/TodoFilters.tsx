import React from 'react';
import { FilterType } from '../types';
import './TodoFilters.css';

interface TodoFiltersProps {
  filter: FilterType;
  onFilterChange: (filter: FilterType) => void;
  activeCount: number;
  completedCount: number;
  onClearCompleted: () => void;
}

const TodoFilters: React.FC<TodoFiltersProps> = ({
  filter,
  onFilterChange,
  activeCount,
  completedCount,
  onClearCompleted,
}) => {
  return (
    <div className="todo-filters">
      <div className="filters-left">
        <span className="items-count">
          {activeCount} {activeCount === 1 ? 'item' : 'items'} left
        </span>
      </div>
      
      <div className="filters-center">
        <button
          className={`filter-button ${filter === 'all' ? 'active' : ''}`}
          onClick={() => onFilterChange('all')}
        >
          All
        </button>
        <button
          className={`filter-button ${filter === 'active' ? 'active' : ''}`}
          onClick={() => onFilterChange('active')}
        >
          Active
        </button>
        <button
          className={`filter-button ${filter === 'completed' ? 'active' : ''}`}
          onClick={() => onFilterChange('completed')}
        >
          Completed
        </button>
      </div>
      
      <div className="filters-right">
        {completedCount > 0 && (
          <button
            className="clear-completed-button"
            onClick={onClearCompleted}
          >
            Clear completed
          </button>
        )}
      </div>
    </div>
  );
};

export default TodoFilters;