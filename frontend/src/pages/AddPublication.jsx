import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'

export default function AddPublication({ member }) {
  const [form, setForm] = useState({ headline: '', writer: '', summary: '' });
  const nav = useNavigate();

  const submit = async e => {
    e.preventDefault();
    const token = localStorage.getItem('token');
    if (!token) return alert('Please login first');

    const res = await fetch('http://localhost:5000/api/publications/add', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
      body: JSON.stringify(form)
    });

    if (res.ok) {
      alert('Publication added!');
      nav('/');
    } else {
      const data = await res.json();
      alert(data.message || 'Error occurred');
    }
  };

  if (!member || member.role !== 'admin')
    return <div className="text-center mt-10 text-red-600">Forbidden — Admins only.</div>;

  return (
    <form onSubmit={submit} className="max-w-sm mx-auto bg-white shadow p-5 rounded">
      <h2 className="font-bold text-xl mb-3 text-center text-purple-600">Add Publication</h2>
      <input
        className="border p-2 w-full mb-2 rounded"
        placeholder="Headline"
        value={form.headline}
        onChange={e => setForm({ ...form, headline: e.target.value })}
      />
      <input
        className="border p-2 w-full mb-2 rounded"
        placeholder="Writer"
        value={form.writer}
        onChange={e => setForm({ ...form, writer: e.target.value })}
      />
      <textarea
        className="border p-2 w-full mb-2 rounded"
        placeholder="Summary"
        value={form.summary}
        onChange={e => setForm({ ...form, summary: e.target.value })}
      />
      <button className="bg-purple-600 text-white w-full py-2 rounded hover:bg-purple-700">
        Add
      </button>
    </form>
  );
}
