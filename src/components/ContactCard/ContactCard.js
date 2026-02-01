import React, { useState } from "react";
import "./ContactCard.css";
import { FaEdit, FaTrash, FaStar, FaRegStar } from "react-icons/fa";
export default function ContactCard({ contact, onDelete, onEdit,sortBy, onToggleFavorite }) {
  const [showFullNotes, setShowFullNotes] = useState(false);
  const shortNotes = (contact.notes || "").length > 60 ? (contact.notes || "").slice(0, 60) + "..." : contact.notes;

  return (
     <div className={`contact-card ${contact.favorite ? "fav" : ""}`}>
      <div className="card-top">
        {/* Hide name when sorting by email */}
        {sortBy.key !== "email" && <h3 className="name">{contact.name}</h3>}

        <button
          onClick={() => onToggleFavorite(contact.id)}
          className="btn btn-sm btn-outline-warning"
        >
          {contact.favorite ? (
            <FaStar color="gold" size={18} />
          ) : (
            <FaRegStar color="gray" size={18} />
          )}
</button>

      </div>

      <div className="card-body">
        <div className="line"><strong>Email:</strong> <span>{contact.email}</span></div>
        <div className="line"><strong>Phone:</strong> <span>{contact.phone || "-"}</span></div>
        <div className="notes">
          <strong>Notes:</strong>{" "}
          <span className="notes-text" title={contact.notes}>
            {showFullNotes ? contact.notes : shortNotes}
          </span>
          { (contact.notes || "").length > 60 && (
            <button className="more" onClick={() => setShowFullNotes((s) => !s)}>
              {showFullNotes ? "Show less" : "Show more"}
            </button>
          )}
        </div>
      </div>

      <div className="card-actions">
          <button onClick={() => onEdit(contact.id)} className="btn btn-sm btn-warning">
  <FaEdit /> Edit
</button>
        <button onClick={() => onDelete(contact.id)} className="btn btn-sm btn-danger">
  <FaTrash /> Delete
</button>
      </div>
    </div>
  );
}
