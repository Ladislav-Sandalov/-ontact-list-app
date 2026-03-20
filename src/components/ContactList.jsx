import React from 'react';
import ContactItem from './ContactItem';
import './ContactList.css';

function ContactList({ contacts, onDelete }) {
  if (contacts.length === 0) {
    return (
      <div className="contact-list-empty">
        <p>Список контактов пуст. Добавьте первый контакт!</p>
      </div>
    );
  }

  return (
    <div className="contact-list">
      <h3>Список контактов ({contacts.length})</h3>
      {contacts.map(contact => (
        <ContactItem
          key={contact.id}
          contact={contact}
          onDelete={onDelete}
        />
      ))}
    </div>
  );
}

export default ContactList;