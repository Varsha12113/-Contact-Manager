import React, { useState, useEffect, useMemo } from "react";
import ContactForm from "./components/ContactForm/ContactForm";
import ContactList from "./components/ContactList/ContactList";
import SearchBar from "./components/SearchContacts/SearchContacts";
import SortControls from "./components/SortControls/SortControls";
import ImportExport from "./components/ImportExport/ImportExport";

export default function App() {
  const [contacts, setContacts] = useState([]);
  const [editingContactId, setEditingContactId] = useState(null);
  const [query, setQuery] = useState("");
  const [sortBy, setSortBy] = useState({ key: "name", dir: "asc" });
  const [message, setMessage] = useState(""); // alert banner message

  useEffect(() => {
    const stored = localStorage.getItem("contacts");
    if (stored) setContacts(JSON.parse(stored));
  }, []);

  useEffect(() => {
    localStorage.setItem("contacts", JSON.stringify(contacts));
  }, [contacts]);

  // Utility: Show alert message
  const showMessage = (text) => {
    setMessage(text);
    setTimeout(() => setMessage(""), 3000);
  };

  const addContact = (contact) => {
    const newContact = {
      ...contact,
      id: Date.now().toString() + Math.random().toString(36).slice(2),
      favorite: false,
    };
    setContacts((prev) => [...prev, newContact]);
    showMessage(`✅ Contact "${contact.name}" added successfully!`);
  };

  const updateContact = (updated) => {
    setContacts((prev) => prev.map((c) => (c.id === updated.id ? updated : c)));
    setEditingContactId(null);
    showMessage(`✏️ Contact "${updated.name}" updated successfully.`);
  };

  const deleteContact = (id) => {
    const contact = contacts.find((x) => x.id === id);
    if (!contact) return;

    // No browser confirm - custom banner
    setContacts((prev) => prev.filter((x) => x.id !== id));
    showMessage(`🗑️ Contact "${contact.name}" deleted successfully.`);
  };

  const toggleFavorite = (id) => {
    setContacts((prev) =>
      prev.map((c) =>
        c.id === id ? { ...c, favorite: !c.favorite } : c
      )
    );
    const contact = contacts.find((c) => c.id === id);
    if (contact) {
      const msg = contact.favorite
        ? `❌ Removed "${contact.name}" from favorites.`
        : `⭐ Added "${contact.name}" to favorites.`;
      showMessage(msg);
    }
  };

  const startEdit = (id) => {
    setEditingContactId(id);
    const contact = contacts.find((c) => c.id === id);
    if (contact) localStorage.setItem("contactFormData", JSON.stringify(contact));
  };

  const filtered = useMemo(() => {
  const q = query.trim().toLowerCase();
  let list = contacts.slice();

  // 🔹 Filter by search query
  if (q) {
    list = list.filter(
      (c) =>
        (c.name || "").toLowerCase().includes(q) ||
        (c.email || "").toLowerCase().includes(q)
    );
  }

  // 🔹 Show only favorites if selected
  if (sortBy.key === "favorite") {
    list = list.filter((c) => c.favorite === true);
  }

  // 🔹 Sorting
  list.sort((a, b) => {
    const key = sortBy.key;

    if (key === "favorite") {
      // Optional: sort favorites by name
      const va = (a.name || "").toLowerCase();
      const vb = (b.name || "").toLowerCase();
      return sortBy.dir === "asc"
        ? va.localeCompare(vb)
        : vb.localeCompare(va);
    } else {
      const va = (a[key] || "").toString().toLowerCase();
      const vb = (b[key] || "").toString().toLowerCase();
      if (va < vb) return sortBy.dir === "asc" ? -1 : 1;
      if (va > vb) return sortBy.dir === "asc" ? 1 : -1;
      return 0;
    }
  });

  return list;
}, [contacts, query, sortBy]);

  const handleImport = (imported) => {
    if (!Array.isArray(imported)) return;
    const existingEmails = new Set(contacts.map((c) => c.email.toLowerCase()));
    const toAdd = imported
      .filter((c) => c.email && !existingEmails.has(c.email.toLowerCase()))
      .map((c) => ({
        id: Date.now().toString() + Math.random().toString(36).slice(2),
        name: c.name || "",
        email: c.email || "",
        phone: c.phone || "",
        notes: c.notes || "",
        favorite: !!c.favorite,
      }));
    if (toAdd.length === 0) {
      showMessage("⚠️ No new contacts to import (duplicates skipped).");
      return;
    }
    setContacts((prev) => [...prev, ...toAdd]);
    showMessage(`📥 Imported ${toAdd.length} contacts.`);
  };

  const handleExport = () => {
    const data = contacts;
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "contacts.json";
    a.click();
    URL.revokeObjectURL(url);
    showMessage(`📤 Exported ${contacts.length} contacts.`);
  };

  return (
    <div className="app-container">
      {/* Alert Banner */}
      {message && <div className="app-alert">{message}</div>}

      <header className="app-header">
        <h1>📇 Contact Manager</h1>
        <div className="header-actions">
          <SearchBar query={query} setQuery={setQuery} />
          <SortControls sortBy={sortBy} setSortBy={setSortBy} />
          <ImportExport onImport={handleImport} onExport={handleExport} />
        </div>
      </header>

      <main className="app-main">
        <section className="left">
          <ContactForm
            contacts={contacts}
            onAddContact={addContact}
            onUpdateContact={updateContact}
            editingContactId={editingContactId}
            clearEditing={() => {
              setEditingContactId(null);
              localStorage.removeItem("contactFormData");
            }}
          />
        </section>

        <section className="right">
          <ContactList
            contacts={filtered}
             sortBy={sortBy} 
            onDelete={deleteContact}
            onEdit={startEdit}
            onToggleFavorite={toggleFavorite}
          />
        </section>
      </main>
    </div>
  );
}
