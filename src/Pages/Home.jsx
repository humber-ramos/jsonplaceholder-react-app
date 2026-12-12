import { Link } from 'react-router-dom';

function Home() {
    return (
        <section
            style={{
                maxWidth: '1000px',
                margin: '0 auto',
                padding: '0 24px 40px',
            }}
        >
            <div
                style={{
                    backgroundColor: '#f8fafc',
                    border: '1px solid #e2e8f0',
                    borderRadius: '12px',
                    padding: '32px',
                    marginBottom: '24px',
                }}
            >
                <h1 style={{ marginTop: 0, marginBottom: '12px', color: '#0f172a' }}>
                    Explorador de JSONPlaceholder
                </h1>
                <p style={{ color: '#475569', lineHeight: 1.6, marginBottom: '24px' }}>
                    Aplicación construida con React, React Router y React Hook Form para consultar
                    usuarios, revisar publicaciones por usuario y crear, editar o eliminar posts.
                </p>

                <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
                    <Link
                        to="/users"
                        style={{
                            textDecoration: 'none',
                            backgroundColor: '#2563eb',
                            color: '#ffffff',
                            padding: '10px 18px',
                            borderRadius: '8px',
                            fontWeight: '600',
                        }}
                    >
                        Ir a Usuarios
                    </Link>

                    <Link
                        to="/posts"
                        style={{
                            textDecoration: 'none',
                            backgroundColor: '#0f172a',
                            color: '#ffffff',
                            padding: '10px 18px',
                            borderRadius: '8px',
                            fontWeight: '600',
                        }}
                    >
                        Ir a Publicaciones
                    </Link>
                </div>
            </div>

            <div
                style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
                    gap: '16px',
                }}
            >
                <div
                    style={{
                        border: '1px solid #e2e8f0',
                        borderRadius: '10px',
                        padding: '20px',
                        backgroundColor: '#ffffff',
                    }}
                >
                    <h2 style={{ marginTop: 0, fontSize: '1.1rem', color: '#0f172a' }}>
                        Usuarios
                    </h2>
                    <p style={{ color: '#475569', marginBottom: 0 }}>
                        Consulta nombre, correo y empresa de cada usuario, y entra al detalle de sus
                        publicaciones.
                    </p>
                </div>

                <div
                    style={{
                        border: '1px solid #e2e8f0',
                        borderRadius: '10px',
                        padding: '20px',
                        backgroundColor: '#ffffff',
                    }}
                >
                    <h2 style={{ marginTop: 0, fontSize: '1.1rem', color: '#0f172a' }}>
                        Publicaciones
                    </h2>
                    <p style={{ color: '#475569', marginBottom: 0 }}>
                        Explora el listado general y gestiona publicaciones con validación de campos
                        mediante `useForm`.
                    </p>
                </div>
            </div>
        </section>
    );
}

export default Home;