import { useEffect, useState } from 'react';
import { Link, useLocation, useParams } from 'react-router-dom';
import { getPostsByUser, getUsers } from '../Services/api';
import AlertMessage from '../Components/AlertMessage';

function UserPosts() {
  // Obtenemos el parámetro ":userId" desde la URL (ej. /users/1/posts -> userId = "1")
  const { userId } = useParams();
  // Obtenemos el estado enviado desde Link en Users.jsx (si existe)
  const location = useLocation();

  // Estado para el nombre del usuario (inicia con el state de navegación si viene disponible)
  const [userName, setUserName] = useState(location.state?.userName || '');
  // Estado para guardar las publicaciones filtradas del usuario
  const [posts, setPosts] = useState([]);
  // Estado de carga mientras se consultan los datos
  const [loading, setLoading] = useState(true);
  // Estado para mensajes de error o avisos
  const [alert, setAlert] = useState(null);

  // useEffect se ejecuta cada vez que cambia userId en la URL
  useEffect(() => {
    let isMounted = true;

    async function loadUserAndPosts() {
      setLoading(true);
      setAlert(null);

      try {
        // Si no tenemos el nombre del usuario (por ejemplo, si recargaron la página directo en la URL),
        // consultamos GET /users para encontrar el nombre correspondiente a userId
        if (!location.state?.userName) {
          const allUsers = await getUsers();
          const matchedUser = allUsers.find((u) => String(u.id) === String(userId));
          if (isMounted && matchedUser) {
            setUserName(matchedUser.name);
          }
        } else if (isMounted) {
          setUserName(location.state.userName);
        }

        // Consultamos las publicaciones filtradas por usuario: GET /posts?userId=...
        const userPosts = await getPostsByUser(userId);

        if (!isMounted) return;

        setPosts(userPosts);

        // Si el usuario no tiene publicaciones, preparamos un mensaje amigable
        if (!userPosts || userPosts.length === 0) {
          setAlert({
            type: 'info',
            message: 'Este usuario todavía no tiene publicaciones disponibles.',
          });
        }
      } catch (error) {
        if (!isMounted) return;

        setAlert({
          type: 'error',
          message: `Ocurrió un problema al cargar las publicaciones del usuario (${error.message}).`,
        });
      } finally {
        if (isMounted) {
          setLoading(false);
        }
      }
    }

    loadUserAndPosts();

    return () => {
      isMounted = false;
    };
  }, [userId, location.state?.userName]);

  return (
    <section
      style={{
        maxWidth: '1000px',
        margin: '0 auto',
        padding: '0 24px 40px',
      }}
    >
      {/* Barra superior con enlace de regreso a Usuarios y título de la vista */}
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          flexWrap: 'wrap',
          gap: '12px',
          marginBottom: '20px',
        }}
      >
        <div>
          <h1 style={{ margin: 0, color: '#0f172a' }}>
            {userName ? `Publicaciones de ${userName}` : `Publicaciones del usuario #${userId}`}
          </h1>
          <p style={{ margin: '4px 0 0', color: '#64748b', fontSize: '0.95rem' }}>
            Detalle filtrado por ID de usuario: {userId}
          </p>
        </div>

        <Link
          to="/users"
          style={{
            textDecoration: 'none',
            backgroundColor: '#e2e8f0',
            color: '#0f172a',
            padding: '9px 14px',
            borderRadius: '8px',
            fontWeight: '600',
          }}
        >
          ← Volver a Usuarios
        </Link>
      </div>

      {/* Mensaje de error o aviso */}
      {alert && (
        <AlertMessage
          type={alert.type}
          message={alert.message}
          onClose={() => setAlert(null)}
        />
      )}

      {/* Renderizado condicional según carga, lista vacía o lista con publicaciones */}
      {loading ? (
        <p style={{ color: '#475569' }}>Cargando publicaciones del usuario...</p>
      ) : posts.length === 0 ? (
        /* Mensaje amigable cuando el usuario no tiene publicaciones */
        <div
          style={{
            border: '1px solid #e2e8f0',
            borderRadius: '10px',
            padding: '24px',
            backgroundColor: '#f8fafc',
            color: '#334155',
          }}
        >
          <p style={{ marginTop: 0, marginBottom: '12px', fontWeight: '600' }}>
            ¡Todo tranquilo por aquí! Este usuario no tiene publicaciones registradas.
          </p>
          <Link
            to="/posts"
            style={{
              textDecoration: 'none',
              color: '#2563eb',
              fontWeight: '600',
            }}
          >
            Ver todas las publicaciones →
          </Link>
        </div>
      ) : (
        /* Listado de publicaciones del usuario */
        <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
          {posts.map((post) => (
            <article
              key={post.id}
              style={{
                border: '1px solid #e2e8f0',
                borderRadius: '10px',
                padding: '20px',
                backgroundColor: '#ffffff',
              }}
            >
              <h2
                style={{
                  marginTop: 0,
                  marginBottom: '8px',
                  fontSize: '1.1rem',
                  color: '#0f172a',
                  textTransform: 'capitalize',
                }}
              >
                {post.title}
              </h2>
              <p style={{ margin: 0, color: '#334155', lineHeight: 1.6 }}>
                {post.body}
              </p>
            </article>
          ))}
        </div>
      )}
    </section>
  );
}

export default UserPosts;