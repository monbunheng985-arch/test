import { useParams, Link } from 'react-router'; // or 'react-router-dom'
import { places } from '../data/places.js';

export default function PlaceDetail() {
  const { id } = useParams();
  const place = places.find((item) => item.id === id);

  if (!place) {
    return (
      <div style={{ textAlign: 'center', padding: '4rem 1rem' }}>
        <h2>Destination not found</h2>
        <Link to="/places" style={{ color: '#0f766e', fontWeight: '600' }}>
          ← Back to Places
        </Link>
      </div>
    );
  }

  return (
    <div>
      <Link to="/places" style={{ color: '#0f766e', textDecoration: 'none', fontWeight: '600' }}>
        ← Back to Places
      </Link>

      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(290px, 1fr))',
        gap: '2rem',
        marginTop: '1.5rem',
        alignItems: 'start'
      }}>
        <img
          src={place.image}
          alt={place.name}
          style={{ width: '100%', height: '380px', objectFit: 'cover', borderRadius: '16px' }}
        />

        <div>
          <span style={{ color: '#0f766e', fontWeight: '700', textTransform: 'uppercase', fontSize: '0.85rem' }}>
            {place.province} • {place.category}
          </span>
          <h1 style={{ margin: '0.4rem 0 0.75rem' }}>{place.name}</h1>
          <p style={{ color: '#475569', marginBottom: '1.25rem', fontWeight: '500' }}>
            ⭐ {place.rating}  •  🗓 Best time: {place.bestTime}  •  ⏱ {place.duration}
          </p>
          <p style={{ color: '#334155', lineHeight: 1.7 }}>{place.description}</p>

          <h3 style={{ marginTop: '1.75rem', marginBottom: '0.5rem' }}>Top Highlights</h3>
          <ul style={{ paddingLeft: '1.25rem', color: '#334155', lineHeight: 1.8 }}>
            {place.highlights.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>

          <div style={{
            marginTop: '1.5rem',
            padding: '1rem 1.25rem',
            background: '#f0fdfa',
            borderLeft: '4px solid #0f766e',
            borderRadius: '8px',
            color: '#115e59'
          }}>
            <strong>Local Tip:</strong> {place.tip}
          </div>
        </div>
      </div>
    </div>
  );
}