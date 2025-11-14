import React, { useState } from 'react'
import { Routes, Route, Link, useNavigate } from 'react-router-dom'
import Signup from './pages/signup'
import Signin from './pages/signin'
import Publications from './pages/Publications'
import AddPublication from './pages/AddPublication'

export default function App() {
  const [member, setMember] = useState(JSON.parse(localStorage.getItem('member')) || null);
  const navigate = useNavigate();

  const logout = () => {
    localStorage.clear();
    setMember(null);
    navigate('/signin');
  };

  return (
    <div className="p-6 font-sans bg-gray-50 min-h-screen">
      <nav className="flex flex-wrap gap-4 mb-6 items-center bg-white p-3 shadow rounded">
        <Link to="/" className="font-bold text-blue-600 text-lg">📚 Digital Book Hub</Link>
        <Link to="/" className="hover:underline">Publications</Link>
        {!member && <Link to="/signup" className="hover:underline">Signup</Link>}
        {!member && <Link to="/signin" className="hover:underline">Signin</Link>}
        {member && member.role === 'admin' && (
          <Link to="/add" className="hover:underline">Add Publication</Link>
        )}
        {member && (
          <>
            <button onClick={logout} className="ml-auto bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600">
              Logout
            </button>
            <span className="text-sm text-gray-600 ml-2">
              Hi, {member.fullName} ({member.role})
            </span>
          </>
        )}
      </nav>

      <Routes>
        <Route path="/" element={<Publications />} />
        <Route path="/signup" element={<Signup setMember={setMember} />} />
        <Route path="/signin" element={<Signin setMember={setMember} />} />
        <Route path="/add" element={<AddPublication member={member} />} />
      </Routes>
    </div>
  );
}
