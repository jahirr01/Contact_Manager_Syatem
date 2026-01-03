import React, { useEffect, useState } from 'react';
import api from '../api';

function ContactForm({ onSaved, initial = {} }) {
  const [name, setName] = useState(initial.name || '');
  const [email, setEmail] = useState(initial.email || '');
  const [phone, setPhone] = useState(initial.phone || '');

  const submit = async (e) => {
    e.preventDefault();
    try {
      if (initial._id) {
        await api.put(`/contacts/${initial._id}`, { name, email, phone });
      } else {
        await api.post('/contacts', { name, email, phone });
      }
      onSaved();
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <form className="contact-form" onSubmit={submit}>
      <input value={name} onChange={(e) => setName(e.target.value)} placeholder="Name" required />
      <input value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Email" />
      <input value={phone} onChange={(e) => setPhone(e.target.value)} placeholder="Phone" required />
      <button className="btn">Save</button>
    </form>
  );
}

export default function Contacts() {
  const [contacts, setContacts] = useState([]);
  const [q, setQ] = useState('');
  const [page, setPage] = useState(1);
  const [limit] = useState(8);
  const [total, setTotal] = useState(0);
  const [editing, setEditing] = useState(null);

  const load = async () => {
    const { data } = await api.get('/contacts', { params: { q, page, limit } });
    setContacts(data.contacts);
    setTotal(data.total);
  };

  useEffect(() => { load(); }, [q, page]);

  const remove = async (id) => {
    await api.delete(`/contacts/${id}`);
    load();
  };

  return (
    <div className="page">
      <div className="panel">
        <div className="panel-left">
          <h2>Contacts</h2>
          <div className="search">
            <input placeholder="Search..." value={q} onChange={(e) => { setQ(e.target.value); setPage(1); }} />
          </div>
          <div className="list">
            {contacts.map(c => (
              <div className="contact" key={c._id}>
                <div className="avatar">
                  {c.avatar ? <img src={`http://localhost:5000${c.avatar}`} alt="avatar" /> : <div className="placeholder">{c.name[0]}</div>}
                </div>
                <div className="info">
                  <div className="name">{c.name}</div>
                  <div className="meta">{c.email} • {c.phone}</div>
                </div>
                <div className="actions">
                  <button onClick={() => setEditing(c)} className="btn small">Edit</button>
                  <button onClick={() => remove(c._id)} className="btn small ghost">Delete</button>
                </div>
              </div>
            ))}
          </div>
          <div className="pagination">
            <button className="btn small" onClick={() => setPage(p => Math.max(1, p - 1))}>Prev</button>
            <span>Page {page} of {Math.max(1, Math.ceil(total / limit))}</span>
            <button className="btn small" onClick={() => setPage(p => p + 1)}>Next</button>
          </div>
        </div>
        <div className="panel-right">
          <h3>{editing ? 'Edit' : 'New'} contact</h3>
          <ContactForm initial={editing || {}} onSaved={() => { setEditing(null); load(); }} />
        </div>
      </div>
    </div>
  );
}
