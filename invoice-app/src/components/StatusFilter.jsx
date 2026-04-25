import React from 'react';

const StatusFilter = ({ currentFilter, onFilterChange }) => {
  const filters = [
    { value: 'all', label: 'All', count: null },
    { value: 'draft', label: 'Draft', count: null },
    { value: 'pending', label: 'Pending', count: null },
    { value: 'paid', label: 'Paid', count: null }
  ];

  return (
    <div style={{ marginBottom: '32px' }}>
      <div style={{ fontSize: '14px', fontWeight: '500', color: 'var(--text-secondary)', marginBottom: '12px' }}>
        Filter by status
      </div>
      <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
        {filters.map(filter => (
          <button
            key={filter.value}
            onClick={() => onFilterChange(filter.value)}
            className={`btn ${currentFilter === filter.value ? 'btn-primary' : 'btn-secondary'}`}
            style={{
              padding: '8px 16px',
              borderRadius: '20px',
              fontSize: '13px',
              border: currentFilter === filter.value ? 'none' : '1px solid var(--border)',
              backgroundColor: currentFilter === filter.value ? 'var(--accent)' : 'var(--bg-tertiary)',
              color: currentFilter === filter.value ? 'white' : 'var(--text-primary)',
              cursor: 'pointer',
              transition: 'all 0.2s ease'
            }}
          >
            {filter.label}
          </button>
        ))}
      </div>
    </div>
  );
};

export default StatusFilter;
