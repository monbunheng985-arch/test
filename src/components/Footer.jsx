export default function Footer() {
  return (
    <footer style={{ borderTop: '1px solid #e2e8f0', background: '#ffffff', padding: '1.5rem', textAlign: 'center', color: '#64748b', fontSize: '0.9rem' }}>
      © {new Date().getFullYear()} Cambodia Travel Guide.
    </footer>
  );
}