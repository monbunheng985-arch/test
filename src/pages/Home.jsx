import { Link } from 'react-router'; // or 'react-router-dom'
import { places } from '../data/places.js';

export default function Home() {
  const featured = places.slice(0, 3);

  return (
    <div>
      {/* Hero Section */}
      <section style={{
        background: 'linear-gradient(135deg, #0f766e, #115e59)',
        color: '#ffffff',
        borderRadius: '20px',
        padding: '3.5rem 2rem',
        textAlign: 'center',
        marginBottom: '3rem'
      }}>
        <p style={{ textTransform: 'uppercase', letterSpacing: '0.12em', fontSize: '0.85rem', fontWeight: '700', opacity: 0.9, margin: 0 }}>
          Cambodia Travel Guide
        </p>
        <h1 style={{ fontSize: '2.75rem', margin: '0.75rem 0', lineHeight: 1.15 }}>
          Discover the Kingdom of Wonder
        </h1>
        <p style={{ maxWidth: '580px', margin: '0 auto 2rem', lineHeight: 1.6, opacity: 0.92 }}>
          From ancient temples in Siem Reap to turquoise islands in Koh Rong and misty pepper farms in Kampot.
        </p>
        <Link
          to="/places"
          style={{
            display: 'inline-block',
            background: '#ffffff',
            color: '#0f766e',
            padding: '0.85rem 1.75rem',
            borderRadius: '999px',
            textDecoration: 'none',
            fontWeight: '700'
          }}
        >
          Explore All Places →
        </Link>
      </section>

      {/* Featured Places */}
      <section>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.25rem' }}>
          <h2 style={{ margin: 0 }}>Featured Destinations</h2>
          <Link to="/places" style={{ color: '#0f766e', textDecoration: 'none', fontWeight: '600' }}>
            View all →
          </Link>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '1.5rem' }}>
          {featured.map((place) => (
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
                  ⭐ {place.rating} • Best: {place.bestTime}
                </p>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}