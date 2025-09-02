import React, { useState } from "react";
import "./Form.css";

export default function AddItemForm() {
  const [formData, setFormData] = useState({
    name: "",
    category: "Academic",
    latitude: "",
    longitude: "",
    description: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Submitted data:", formData);
    alert("Item added!");
  };

  return (
    <div className="form-container">
      <h2>Add New Location</h2>
      <form onSubmit={handleSubmit}>
        <input name="name" placeholder="Location Name" value={formData.name} onChange={handleChange} required />
        <select name="category" value={formData.category} onChange={handleChange}>
          <option>Academic</option>
          <option>Hostel</option>
          <option>Facility</option>
        </select>
        <input name="latitude" type="number" placeholder="Latitude" value={formData.latitude} onChange={handleChange} required />
        <input name="longitude" type="number" placeholder="Longitude" value={formData.longitude} onChange={handleChange} required />
        <textarea name="description" placeholder="Description" value={formData.description} onChange={handleChange}></textarea>
        <button type="submit">Add Location</button>
      </form>
    </div>
  );
}
