import React from 'react';
import './ContactItem.css';

function ContactItem({ contact, onDelete }) {
  return (
    <div className="contact-item">
      <div className="contact-info">
        <h4 className="contact-name">{contact.name}</h4>
        <p className="contact-detail">
          <span className="contact-label">Телефон:</span> {contact.phone}
        </p>
        <p className="contact-detail">
          <span className="contact-label">Email:</span> {contact.email}
        </p>
      </div>
      <button 
        className="delete-btn"
        onClick={() => onDelete(contact.id)}
        title="Удалить контакт"
      >
        ×
      </button>
    </div>
  );
}

export default ContactItem;