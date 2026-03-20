import React, { useState } from 'react';
import './AddContactForm.css';

function AddContactForm({ onAddContact }) {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: ''
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    // Проверка на заполненные поля
    if (!formData.name || !formData.phone || !formData.email) {
      alert('Пожалуйста, заполните все поля');
      return;
    }

    // Создание нового контакта с уникальным ID
    const newContact = {
      ...formData,
      id: Date.now() // простой способ генерации уникального ID
    };

    onAddContact(newContact);

    // Очистка формы
    setFormData({
      name: '',
      phone: '',
      email: ''
    });
  };

  return (
    <div className="add-contact-form">
      <h3>Добавить новый контакт</h3>
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <input
            type="text"
            name="name"
            placeholder="Имя"
            value={formData.name}
            onChange={handleChange}
            className="form-input"
          />
        </div>
        <div className="form-group">
          <input
            type="tel"
            name="phone"
            placeholder="Телефон"
            value={formData.phone}
            onChange={handleChange}
            className="form-input"
          />
        </div>
        <div className="form-group">
          <input
            type="email"
            name="email"
            placeholder="Email"
            value={formData.email}
            onChange={handleChange}
            className="form-input"
          />
        </div>
        <button type="submit" className="submit-btn">
          Добавить контакт
        </button>
      </form>
    </div>
  );
}

export default AddContactForm;