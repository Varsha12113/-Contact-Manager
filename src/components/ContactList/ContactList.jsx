import React from "react";
import ContactCard from '../ContactCard/ContactCard';
import "./ContactList.css";

export default function ContactList({ contacts, onDelete, sortBy, onEdit, onToggleFavorite }) {
  if (!contacts || contacts.length === 0) {
    return <div className="no-contacts">No contacts found.</div>;
  }

  return (
    <div className="contact-list-grid">
      {contacts.map((c) => (
        <ContactCard
          key={c.id}
          contact={c}
          sortBy={sortBy}
          onDelete={() => onDelete(c.id)}
          onEdit={() => onEdit(c.id)}
          onToggleFavorite={() => onToggleFavorite(c.id)}
        />
      ))}
    </div>
  );
}
