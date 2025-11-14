import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'

export default function Signin({ setMember }) {
  const [form, setForm] = useState({ emailAddress: '', passwordHash: '' });
  const nav = useNavigate();

  const handleSubmit = async e => {
    e.preventDefault();
    const res = await fetch('http://localhost:5000/api/accounts/signin', {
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
    } else alert(data.message || 'Signin failed');
  };

  return (
    <form onSubmit={handleSubmit} className="max-w-sm mx-auto bg-white shadow p-5 rounded">
      <h2 className="font-bold text-xl mb-3 text-center text-green-600">Sign In</h2>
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
      <button className="bg-green-600 text-white w-full py-2 rounded hover:bg-green-700">Login</button>
    </form>
  );
}
