import React, { useState } from 'react';
import './AdminForm.css';

const AdminForm = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    role: '',
    password: ''
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Form Submitted:', formData);
    // Here you can later add an API call
  };

  return (
    <div className="admin-form-container">
      <h2>Admin Panel - Add New Admin</h2>
      <form onSubmit={handleSubmit} className="admin-form">
        <label>
          Name:
          <input type="text" name="name" required onChange={handleChange} />
        </label>

        <label>
          Email:
          <input type="email" name="email" required onChange={handleChange} />
        </label>

        <label>
          Role:
          <input type="text" name="role" required onChange={handleChange} />
        </label>

        <label>
          Password:
          <input type="password" name="password" required onChange={handleChange} />
        </label>

        <button type="submit">Submit</button>
      </form>
    </div>
  );
};

export default AdminForm;
