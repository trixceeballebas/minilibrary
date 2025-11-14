import React, { useEffect, useState } from 'react'

export default function Publications() {
  const [publications, setPublications] = useState([]);

  useEffect(() => {
    fetch('http://localhost:5000/api/publications')
      .then(res => res.json())
      .then(setPublications)
      .catch(() => setPublications([]));
  }, []);

  return (
    <div className="publications-container">
      <h2>Publications</h2>
      {publications.length === 0 && (
        <p style={{ textAlign: 'center', color: '#64748b' }}>No publications yet.</p>
      )}
      <ul>
        {publications.map(pub => (
          <li key={pub._id}>
            <h3>{pub.headline}</h3>
            <p className="writer">{pub.writer}</p>
            <p className="summary">{pub.summary}</p>
          </li>
        ))}
      </ul>
    </div>
  );
}
