import { NavLink } from 'react-router-dom';

function Navbar() {
    const linkStyle = ({ isActive }) => ({
        textDecoration: 'none',
        padding: '8px 14px',
        borderRadius: '6px',
        fontWeight: isActive ? '700' : '500',
        backgroundColor: isActive ? '#1e293b' : 'transparent',
        color: isActive ? '#ffffff' : '#cbd5e1',
    });

    return (
        <header
            style={{
                backgroundColor: '#0f172a',
                padding: '14px 24px',
                marginBottom: '24px',
            }}
        >
            <nav
                style={{
                    maxWidth: '1000px',
                    margin: '0 auto',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    flexWrap: 'wrap',
                    gap: '12px',
                }}
            >
                <span style={{ color: '#ffffff', fontWeight: '700', fontSize: '1.1rem' }}>
                    JSONPlaceholder App
                </span>

                <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                    <NavLink to="/" end style={linkStyle}>
                        Inicio
                    </NavLink>
                    <NavLink to="/users" style={linkStyle}>
                        Usuarios
                    </NavLink>
                    <NavLink to="/posts" style={linkStyle}>
                        Publicaciones
                    </NavLink>
                </div>
            </nav>
        </header>
    );
}

export default Navbar;