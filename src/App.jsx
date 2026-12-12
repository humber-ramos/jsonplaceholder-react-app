import { BrowserRouter, Link, Route, Routes } from 'react-router-dom';
import Navbar from './Components/Navbar';
import Home from './Pages/Home';
import Users from './Pages/Users';
import Posts from './Pages/Posts';
import UserPosts from './Pages/UserPosts';

// Componente auxiliar para rutas no encontradas (404)
function NotFound() {
    return (
        <section
            style={{
                maxWidth: '1000px',
                margin: '0 auto',
                padding: '0 24px 40px',
            }}
        >
            <h1 style={{ marginTop: 0, color: '#0f172a' }}>Página no encontrada</h1>
            <p style={{ color: '#475569' }}>
                La ruta que intentaste visitar no existe.
            </p>
            <Link
                to="/"
                style={{
                    textDecoration: 'none',
                    backgroundColor: '#2563eb',
                    color: '#ffffff',
                    padding: '10px 16px',
                    borderRadius: '8px',
                    fontWeight: '600',
                    display: 'inline-block',
                }}
            >
                Volver al Inicio
            </Link>
        </section>
    );
}

function App() {
    return (
        // BrowserRouter habilita el enrutamiento basado en la URL del navegador
        <BrowserRouter>
            {/* Navbar se mantiene visible en todas las vistas */}
            <Navbar />

            {/* main envuelve el contenido cambiante según la ruta activa */}
            <main>
                <Routes>
                    {/* Vista de Inicio */}
                    <Route path="/" element={<Home />} />

                    {/* Vista de Usuarios (GET /users) */}
                    <Route path="/users" element={<Users />} />

                    {/* Vista Detalle por usuario (GET /posts?userId=...) */}
                    <Route path="/users/:userId/posts" element={<UserPosts />} />

                    {/* Vista de Publicaciones (GET /posts + CRUD con useForm) */}
                    <Route path="/posts" element={<Posts />} />

                    {/* Ruta de respaldo si escriben una URL inválida */}
                    <Route path="*" element={<NotFound />} />
                </Routes>
            </main>
        </BrowserRouter>
    );
}

export default App;