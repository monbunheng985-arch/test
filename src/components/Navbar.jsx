import { NavLink } from 'react-router'; // or 'react-router-dom'
import logo from '../assets/logo.png';

export default function Navbar() {
  const linkStyle = ({ isActive }) => ({
    textDecoration: 'none',
    color: isActive ? '#0f766e' : '#475569',
    fontWeight: isActive ? '700' : '500',
    borderBottom: isActive ? '2px solid #0f766e' : '2px solid transparent',
    paddingBottom: '4px'
  });

  return (
    <header style={{ borderBottom: '1px solid #e2e8f0', background: '#ffffff', position: 'sticky', top: 0, zIndex: 10 }}>
      <div style={{
        maxWidth: '1100px',
        margin: '0 auto',
        padding: '1rem 1.5rem',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        gap: '1rem',
        flexWrap: 'wrap'
      }}>

<NavLink to="/" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', textDecoration: 'none', color: '#0f172a', fontWeight: '800', fontSize: '1.2rem' }}>
  <img src={logo} alt="" style={{ height: '60px', width: 'auto' }} />
  Camvisite Cambodia
</NavLink>

        <nav style={{ display: 'flex', gap: '1.5rem', alignItems: 'center' }}>
          <NavLink to="/" style={linkStyle} end>Home</NavLink>
          <NavLink to="/places" style={linkStyle}>Places</NavLink>
          <NavLink to="/about" style={linkStyle}>About</NavLink>
          <NavLink to="/contact" style={linkStyle}>Contact</NavLink>
        </nav>
      </div>
    </header>
  );
}