import { Link } from 'react-router'; // or 'react-router-dom'

export default function NotFound() {
  return (
    <div style={{ textAlign: 'center', padding: '5rem 1rem' }}>
      <h1 style={{ fontSize: '4rem', margin: 0, color: '#0f766e' }}>404</h1>
      <h2 style={{ margin: '0.5rem 0 1rem' }}>Page Not Found</h2>
      <p style={{ color: '#64748b', marginBottom: '2rem' }}>
        Looks like you wandered off the map. Let's get you back on track.
      </p>
      <Link
        to="/"
        style={{
          display: 'inline-block',
          background: '#0f766e',
          color: '#ffffff',
          padding: '0.75rem 1.5rem',
          borderRadius: '999px',
          textDecoration: 'none',
          fontWeight: '600'
        }}
      >
        Back to Home
      </Link>
    </div>
  );
}