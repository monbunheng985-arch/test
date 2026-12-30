import { useState } from 'react';
import { Link } from 'react-router'; // or 'react-router-dom'
import { places } from '../data/places.js';

const categories = ['All', 'Culture', 'Beaches', 'Food', 'City', 'Nature'];

export default function Places() {
  const [selected, setSelected] = useState('All');
  const [query, setQuery] = useState('');

  const filtered = places.filter((place) => {
    const matchCategory = selected === 'All' || place.category === selected;
    const matchSearch =
      place.name.toLowerCase().includes(query.toLowerCase()) ||
      place.province.toLowerCase().includes(query.toLowerCase());
    return matchCategory && matchSearch;
  });

  return (
    <div>
      <h1 style={{ marginBottom: '0.5rem' }}>Places to Visit in Cambodia</h1>
      <p style={{ color: '#64748b', marginBottom: '1.5rem' }}>
        Filter by category or search by name and province. Click any destination to see full travel tips.
      </p>

      {/* Search Bar */}
      <input
        type="text"
        placeholder="Search Angkor, Kampot, Koh Rong..."
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        style={{
          width: '100%',
          maxWidth: '400px',
          padding: '0.7rem 1rem',
          borderRadius: '10px',
          border: '1px solid #cbd5e1',
          marginBottom: '1.25rem',
          fontSize: '0.95rem'
        }}
      />

      {/* Category Filter Buttons */}
      <div style={{ display: 'flex', gap: '0.6rem', flexWrap: 'wrap', marginBottom: '2rem' }}>
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setSelected(cat)}
            style={{
              padding: '0.5rem 1.1rem',
              borderRadius: '999px',
              border: '1px solid #cbd5e1',
              cursor: 'pointer',
              background: selected === cat ? '#0f766e' : '#ffffff',
              color: selected === cat ? '#ffffff' : '#0f172a',
              fontWeight: '600'
            }}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Places Grid */}
      {filtered.length === 0 ? (
        <p style={{ color: '#64748b' }}>No destinations match your search.</p>
      ) : (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(270px, 1fr))', gap: '1.5rem' }}>
          {filtered.map((place) => (
            <Link
              key={place.id}
              to={`/places/${place.id}`}
              style={{
                textDecoration: 'none',
                color: 'inherit',
                background: '#ffffff',
                borderRadius: '14px',
                overflow: 'hidden',
                border: '1px solid #e2e8f0',
                display: 'flex',
                flexDirection: 'column'
              }}
            >
              <img
                src={place.image}
                alt={place.name}
                style={{ width: '100%', height: '190px', objectFit: 'cover' }}
              />
              <div style={{ padding: '1rem' }}>
                <span style={{ fontSize: '0.75rem', color: '#0f766e', fontWeight: '700', textTransform: 'uppercase' }}>
                  {place.province} • {place.category}
                </span>
                <h3 style={{ margin: '0.35rem 0 0.5rem' }}>{place.name}</h3>
                <p style={{ margin: 0, color: '#64748b', fontSize: '0.9rem' }}>
                  ⭐ {place.rating} • {place.duration}
                </p>
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
