import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'

export default function Signup({ setMember }) {
  const [form, setForm] = useState({ fullName: '', emailAddress: '', passwordHash: '', role: 'reader' });
  const nav = useNavigate();

  const handleSubmit = async e => {
    e.preventDefault();
    const res = await fetch('http://localhost:5000/api/accounts/signup', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(form)
    });
    const data = await res.json();
    if (data.token) {
      localStorage.setItem('token', data.token);
      localStorage.setItem('member', JSON.stringify(data.member));
      setMember(data.member);
      nav('/');
    } else alert(data.message || 'Signup failed');
  };

  return (
    <form onSubmit={handleSubmit} className="max-w-sm mx-auto bg-white shadow p-5 rounded">
      <h2 className="font-bold text-xl mb-3 text-center text-blue-600">Create Account</h2>
      <input
        className="border p-2 w-full mb-2 rounded"
        placeholder="Full Name"
        value={form.fullName}
        onChange={e => setForm({ ...form, fullName: e.target.value })}
      />
      <input
        className="border p-2 w-full mb-2 rounded"
        placeholder="Email"
        value={form.emailAddress}
        onChange={e => setForm({ ...form, emailAddress: e.target.value })}
      />
      <input
        className="border p-2 w-full mb-2 rounded"
        type="password"
        placeholder="Password"
        value={form.passwordHash}
        onChange={e => setForm({ ...form, passwordHash: e.target.value })}
      />
      <select
        className="border p-2 w-full mb-2 rounded"
        value={form.role}
        onChange={e => setForm({ ...form, role: e.target.value })}
      >
        <option value="reader">Reader</option>
        <option value="admin">Admin</option>
      </select>
      <button className="bg-blue-600 text-white w-full py-2 rounded hover:bg-blue-700">Signup</button>
    </form>
  );
}
