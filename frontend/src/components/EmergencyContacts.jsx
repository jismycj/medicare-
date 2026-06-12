import { useState } from "react";

function EmergencyContacts({ contacts, onAdd, onDelete }) {
  const [relation, setRelation] = useState("");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");

  const handleSubmit = (event) => {
    event.preventDefault();
    onAdd({ relation, name, phone });
    setRelation("");
    setName("");
    setPhone("");
  };

  return (
    <div className="card">
      <h2>Emergency Contacts</h2>
      <form className="form" onSubmit={handleSubmit}>
        <label>
          Relation
          <input value={relation} onChange={(e) => setRelation(e.target.value)} placeholder="Son/Daughter/Relative" required />
        </label>
        <label>
          Name
          <input value={name} onChange={(e) => setName(e.target.value)} required />
        </label>
        <label>
          Phone
          <input value={phone} onChange={(e) => setPhone(e.target.value)} type="tel" required />
        </label>
        <button type="submit">Add Contact</button>
      </form>
      <div className="profile-section">
        <h3>Emergency Contact List</h3>
        {contacts.length === 0 ? (
          <p>No emergency contacts added.</p>
        ) : (
          <ul>
            {contacts.map((contact) => (
              <li key={contact._id}>
                <strong>{contact.relation}</strong> • {contact.name} • {contact.phone}
                <button className="danger small-button" onClick={() => onDelete(contact._id)}>Delete</button>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}

export default EmergencyContacts;
