import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { getUsers } from '../Services/api';
import AlertMessage from '../Components/AlertMessage';

function Users() {
    // Estado para almacenar la lista de usuarios obtenida de la API
    const [users, setUsers] = useState([]);
    // Estado para indicar si los datos todavía se están descargando
    const [loading, setLoading] = useState(true);
    // Estado para guardar mensajes de error o avisos (ej. sin datos)
    const [alert, setAlert] = useState(null);

    useEffect(() => {
        // Bandera para evitar actualizar el estado si el usuario cambia de vista antes de que termine el fetch
        let isMounted = true;

        async function fetchUsers() {
            setLoading(true);
            setAlert(null);

            try {
                // Llamamos a la función GET /users definida en src/Services/api.js
                const data = await getUsers();

                if (!isMounted) return;

                // Guardamos los usuarios en el estado
                setUsers(data);

                // Si la API devuelve un arreglo vacío, preparamos un mensaje claro de que no hay datos
                if (!data || data.length === 0) {
                    setAlert({
                        type: 'warning',
                        message: 'No hay usuarios disponibles en este momento.',
                    });
                }
            } catch (error) {
                if (!isMounted) return;

                // Mostramos un mensaje claro si falla la petición o hay problema de red
                setAlert({
                    type: 'error',
                    message: `No se pudieron cargar los usuarios (${error.message}).`,
                });
            } finally {
                // Tanto si hubo éxito como si hubo error, terminamos el estado de carga
                if (isMounted) {
                    setLoading(false);
                }
            }
        }

        fetchUsers();

        // Función de limpieza al desmontar el componente
        return () => {
            isMounted = false;
        };
    }, []); // El arreglo vacío [] indica que solo se ejecuta al montar la vista

    return (
        <section
            style={{
                maxWidth: '1000px',
                margin: '0 auto',
                padding: '0 24px 40px',
            }}
        >
            <h1 style={{ marginTop: 0, marginBottom: '16px', color: '#0f172a' }}>
                Usuarios
            </h1>

            {/* Componente reutilizable para mostrar mensajes de advertencia o error */}
            {alert && (
                <AlertMessage
                    type={alert.type}
                    message={alert.message}
                    onClose={() => setAlert(null)}
                />
            )}

            {/* Mientras loading sea true, mostramos un indicador de carga */}
            {loading ? (
                <p style={{ color: '#475569' }}>Cargando usuarios...</p>
            ) : users.length === 0 ? (
                /* Respaldo visual por si el usuario cerró la alerta y sigue sin haber usuarios */
                <AlertMessage
                    type="warning"
                    message="No hay datos de usuarios disponibles."
                />
            ) : (
                /* Cuadrícula responsiva con las tarjetas de cada usuario */
                <div
                    style={{
                        display: 'grid',
                        gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
                        gap: '16px',
                    }}
                >
                    {users.map((user) => (
                        <article
                            key={user.id}
                            style={{
                                border: '1px solid #e2e8f0',
                                borderRadius: '10px',
                                padding: '20px',
                                backgroundColor: '#ffffff',
                                display: 'flex',
                                flexDirection: 'column',
                                justifyContent: 'space-between',
                                gap: '16px',
                            }}
                        >
                            <div>
                                {/* Nombre del usuario */}
                                <h2
                                    style={{
                                        marginTop: 0,
                                        marginBottom: '8px',
                                        fontSize: '1.15rem',
                                        color: '#0f172a',
                                    }}
                                >
                                    {user.name}
                                </h2>

                                {/* Correo electrónico del usuario */}
                                <p style={{ margin: '0 0 6px', color: '#334155' }}>
                                    <strong>Correo:</strong> {user.email}
                                </p>

                                {/* Empresa del usuario (en JSONPlaceholder viene dentro de user.company.name) */}
                                <p style={{ margin: 0, color: '#334155' }}>
                                    <strong>Empresa:</strong> {user.company?.name || 'No especificada'}
                                </p>
                            </div>

                            {/* Botón/enlace para navegar a la vista Detalle por usuario */}
                            <Link
                                to={`/users/${user.id}/posts`}
                                state={{ userName: user.name, userCompany: user.company?.name }}
                                style={{
                                    textAlign: 'center',
                                    textDecoration: 'none',
                                    backgroundColor: '#2563eb',
                                    color: '#ffffff',
                                    padding: '10px 14px',
                                    borderRadius: '8px',
                                    fontWeight: '600',
                                }}
                            >
                                Ver publicaciones
                            </Link>
                        </article>
                    ))}
                </div>
            )}
        </section>
    );
}

export default Users;