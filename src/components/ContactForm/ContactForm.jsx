import React, { useState, useEffect } from "react";
import "./ContactForm.css";
import { FaPlus } from "react-icons/fa";
import { FaTimes } from "react-icons/fa";



export default function ContactForm({
  contacts,
  onAddContact,
  onUpdateContact,
  editingContactId,
  clearEditing,
}) {
  const blank = { name: "", email: "", phone: "", notes: "" };

  const [formData, setFormData] = useState(blank);
  const [errors, setErrors] = useState({});

  const nameRegex = /^[A-Za-z\s]+$/;
  const emailRegex = /^\S+@\S+\.\S+$/;
  const phoneRegex = /^\d{10}$/;

  // Load persisted form data (also used for edit prefilling)
  useEffect(() => {
    const saved = localStorage.getItem("contactFormData");
    if (saved) {
      try {
        const obj = JSON.parse(saved);
        setFormData({
          name: obj.name || "",
          email: obj.email || "",
          phone: obj.phone || "",
          notes: obj.notes || "",
          id: obj.id || undefined,
          favorite: obj.favorite || false,
        });
      } catch {
        setFormData(blank);
      }
    } else {
      setFormData(blank);
    }
  }, [editingContactId]); // when editing changes, reload

  // persist form while typing
  useEffect(() => {
    localStorage.setItem("contactFormData", JSON.stringify(formData));
  }, [formData]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    // prevent numbers in name
    if (name === "name" && /[0-9]/.test(value)) return;
    setFormData((prev) => ({ ...prev, [name]: value }));
    setErrors((prev) => ({ ...prev, [name]: "" }));
  };

  // Validate fields and return boolean
  const validate = () => {
    const newErr = {};
    if (!formData.name.trim()) newErr.name = "Name is required.";
    else if (!nameRegex.test(formData.name.trim())) newErr.name = "Only letters and spaces allowed.";
    else if (formData.name.trim().length < 2) newErr.name = "Name must be at least 2 characters.";

    if (!formData.email.trim()) newErr.email = "Email is required.";
    else if (!emailRegex.test(formData.email.trim())) newErr.email = "Invalid email format.";

    if (formData.phone.trim() && !phoneRegex.test(formData.phone.trim()))
      newErr.phone = "Phone must be 10 digits.";

    if (!formData.notes.trim()) newErr.notes = "Notes are required.";
    else if (formData.notes.trim().length < 5) newErr.notes = "Notes must be at least 5 characters.";

    // duplicate check (email or name) excluding current editing id
    const dup = contacts.some(
      (c) =>
        c.id !== formData.id &&
        (c.email.toLowerCase() === (formData.email || "").toLowerCase() ||
          c.name.toLowerCase() === (formData.name || "").toLowerCase())
    );
    if (dup) {
      // set both messages if both collide, otherwise attach to the relevant field
      newErr.email = newErr.email || "Name or Email already exists.";
      newErr.name = newErr.name || "Name or Email already exists.";
    }

    setErrors(newErr);
    return Object.keys(newErr).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;

    // If editing, update; else add
    if (formData.id) {
      onUpdateContact({
        id: formData.id,
        name: formData.name.trim(),
        email: formData.email.trim(),
        phone: formData.phone.trim(),
        notes: formData.notes.trim(),
        favorite: !!formData.favorite,
      });
    } else {
      onAddContact({
        name: formData.name.trim(),
        email: formData.email.trim(),
        phone: formData.phone.trim(),
        notes: formData.notes.trim(),
      });
    }

    // Clear
    setFormData(blank);
    setErrors({});
    localStorage.removeItem("contactFormData");
    if (typeof clearEditing === "function") clearEditing();
  };

  const handleCancel = () => {
    setFormData(blank);
    setErrors({});
    localStorage.removeItem("contactFormData");
    if (typeof clearEditing === "function") clearEditing();
  };

  return (
    <div className="contact-form-card">
      <h2>{formData.id ? "Edit Contact" : "Add Contact"}</h2>
      <form onSubmit={handleSubmit} className="contact-form">
        <label>
          Name *
          <input name="name" value={formData.name} onChange={handleChange} placeholder="Full name" />
          {errors.name && <div className="error">{errors.name}</div>}
        </label>

        <label>
          Email *
          <input name="email" value={formData.email} onChange={handleChange} placeholder="email@example.com" />
          {errors.email && <div className="error">{errors.email}</div>}
        </label>

        <label>
          Phone
          <input name="phone" value={formData.phone} onChange={handleChange} placeholder="10 digits" />
          {errors.phone && <div className="error">{errors.phone}</div>}
        </label>

        <label>
          Notes *
          <textarea name="notes" value={formData.notes} onChange={handleChange} placeholder="Short notes..." />
          {errors.notes && <div className="error">{errors.notes}</div>}
        </label>

        <div className="form-buttons">
        <button type="submit" className="btn btn-primary">
  <FaPlus style={{ marginRight: "6px" }} />
  {formData.id ? "Update Contact" : "Add Contact"}
</button>
         <button type="button" className="btn btn-secondary" onClick={handleCancel}>
  <FaTimes style={{ marginRight: "6px" }} />
  Cancel
</button>
        </div>
      </form>
    </div>
  );
}
