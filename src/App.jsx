import React, { useState } from 'react';
import AddContactForm from './components/AddContactForm';
import ContactList from './components/ContactList';
import ContactFilter from './components/ContactFilter';
import './App.css';

function App() {
  // Начальные данные для демонстрации
  const [contacts, setContacts] = useState([
    { id: 1, name: 'Иван Иванов', phone: '+7 (999) 123-45-67', email: 'ivan@ya.ru' },
    { id: 2, name: 'Петр Петров', phone: '+7 (999) 234-56-78', email: 'petr@ya.ru' },
    { id: 3, name: 'Мария Сидорова', phone: '+7 (999) 345-67-89', email: 'maria@ya.ru' },
  ]);

  const [filterText, setFilterText] = useState('');

  // Добавление нового контакта
  const handleAddContact = (newContact) => {
    setContacts([...contacts, newContact]);
  };

  // Удаление контакта
  const handleDeleteContact = (contactId) => {
    setContacts(contacts.filter(contact => contact.id !== contactId));
  };

  // Фильтрация контактов
  const filteredContacts = contacts.filter(contact => 
    contact.name.toLowerCase().includes(filterText.toLowerCase()) ||
    contact.phone.includes(filterText) ||
    contact.email.toLowerCase().includes(filterText.toLowerCase())
  );

  return (
    <div className="app">
      <header className="app-header">
        <h1> Список контактов</h1>
      </header>
      
      <main className="app-main">
        <AddContactForm onAddContact={handleAddContact} />
        <ContactFilter 
          filterText={filterText} 
          onFilterChange={setFilterText} 
        />
        <ContactList 
          contacts={filteredContacts} 
          onDelete={handleDeleteContact} 
        />
      </main>
    </div>
  );
}

export default App;