import React from 'react';
import './ContactFilter.css';

function ContactFilter({ filterText, onFilterChange }) {
  return (
    <div className="contact-filter">
      <input
        type="text"
        placeholder="Поиск контактов..."
        value={filterText}
        onChange={(e) => onFilterChange(e.target.value)}
        className="filter-input"
      />
    </div>
  );
}

export default ContactFilter;