import { useEffect, useState } from 'react';
import {
    createPost,
    deletePost,
    getPosts,
    updatePost,
} from '../Services/api';
import PostForm from '../Components/PostForm';
import AlertMessage from '../Components/AlertMessage';

function Posts() {
    // Estado principal con la lista de publicaciones
    const [posts, setPosts] = useState([]);
    // Estado para mostrar indicador mientras cargan las publicaciones iniciales
    const [loading, setLoading] = useState(true);
    // Estado para guardar la publicación que se está editando (null = modo crear)
    const [editingPost, setEditingPost] = useState(null);
    // Estado para bloquear botones mientras se ejecuta una petición POST, PUT o DELETE
    const [isSubmitting, setIsSubmitting] = useState(false);
    // Estado para mensajes claros de creación, edición, eliminación, sin datos o error
    const [alert, setAlert] = useState(null);

    // Cargamos las publicaciones iniciales al montar el componente
    useEffect(() => {
        let isMounted = true;

        async function fetchAllPosts() {
            setLoading(true);
            setAlert(null);

            try {
                // Consumimos GET /posts desde src/services/api.js
                const data = await getPosts();

                if (!isMounted) return;

                setPosts(data);

                // Si la API no devuelve publicaciones, mostramos mensaje claro de falta de datos
                if (!data || data.length === 0) {
                    setAlert({
                        type: 'warning',
                        message: 'No hay publicaciones disponibles en este momento.',
                    });
                }
            } catch (error) {
                if (!isMounted) return;

                setAlert({
                    type: 'error',
                    message: `No se pudieron cargar las publicaciones (${error.message}).`,
                });
            } finally {
                if (isMounted) {
                    setLoading(false);
                }
            }
        }

        fetchAllPosts();

        return () => {
            isMounted = false;
        };
    }, []);

    // Maneja tanto la creación (POST) como la edición (PUT) desde PostForm
    const handleSavePost = async (formData) => {
        setIsSubmitting(true);
        setAlert(null);

        try {
            if (editingPost) {
                // MODO EDITAR: enviamos PUT /posts/:id
                const updatedFromApi = await updatePost(editingPost.id, {
                    ...editingPost,
                    ...formData,
                });

                // Construimos el objeto actualizado conservando el id original
                const updatedPost = {
                    ...editingPost,
                    ...formData,
                    id: editingPost.id,
                    // Si la API devolvió algún dato adicional útil, lo integramos sin perder id ni campos editados
                    ...(updatedFromApi || {}),
                    title: formData.title,
                    body: formData.body,
                    userId: formData.userId,
                };

                // Reemplazamos únicamente la publicación editada en el estado local
                setPosts((prevPosts) =>
                    prevPosts.map((post) => (post.id === editingPost.id ? updatedPost : post))
                );

                // Salimos del modo edición
                setEditingPost(null);

                // Mostramos mensaje claro de que la publicación fue editada
                setAlert({
                    type: 'success',
                    message: `La publicación #${updatedPost.id} se editó correctamente.`,
                });

                return true;
            } else {
                // MODO CREAR: enviamos POST /posts
                const createdFromApi = await createPost(formData);

                // JSONPlaceholder suele devolver id: 101 en nuevas creaciones;
                // si ya existe un post con ese id en la lista local, generamos un id único para evitar duplicados de key
                const existsId = posts.some((p) => p.id === createdFromApi.id);
                const maxExistingId = posts.reduce(
                    (maxId, post) => (post.id > maxId ? post.id : maxId),
                    0
                );
                const newId =
                    createdFromApi?.id && !existsId ? createdFromApi.id : maxExistingId + 1;

                const newPost = {
                    userId: formData.userId,
                    title: formData.title,
                    body: formData.body,
                    id: newId,
                };

                // Agregamos la nueva publicación al inicio de la lista para verla de inmediato
                setPosts((prevPosts) => [newPost, ...prevPosts]);

                // Mostramos mensaje claro de que la publicación fue creada
                setAlert({
                    type: 'success',
                    message: `La publicación "${newPost.title}" se creó correctamente.`,
                });

                return true;
            }
        } catch (error) {
            setAlert({
                type: 'error',
                message: editingPost
                    ? `No se pudo editar la publicación (${error.message}).`
                    : `No se pudo crear la publicación (${error.message}).`,
            });
            return false;
        } finally {
            setIsSubmitting(false);
        }
    };

    // Maneja la eliminación de una publicación (DELETE /posts/:id)
    const handleDeletePost = async (postId) => {
        setIsSubmitting(true);
        setAlert(null);

        try {
            await deletePost(postId);

            // Eliminamos el post del estado local para reflejar el cambio en pantalla
            const updatedList = posts.filter((post) => post.id !== postId);
            setPosts(updatedList);

            // Si estábamos editando justamente ese post, cancelamos el modo edición
            if (editingPost && editingPost.id === postId) {
                setEditingPost(null);
            }

            // Si tras eliminar ya no quedan publicaciones, informamos también que no hay datos disponibles
            if (updatedList.length === 0) {
                setAlert({
                    type: 'warning',
                    message: `La publicación #${postId} se eliminó. Ya no hay publicaciones disponibles.`,
                });
            } else {
                // Mensaje claro de eliminación exitosa
                setAlert({
                    type: 'success',
                    message: `La publicación #${postId} se eliminó correctamente.`,
                });
            }
        } catch (error) {
            setAlert({
                type: 'error',
                message: `No se pudo eliminar la publicación #${postId} (${error.message}).`,
            });
        } finally {
            setIsSubmitting(false);
        }
    };

    // Prepara una publicación para editarla y sube el scroll al formulario
    const handleStartEdit = (post) => {
        setEditingPost(post);
        setAlert(null);
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    return (
        <section
            style={{
                maxWidth: '1000px',
                margin: '0 auto',
                padding: '0 24px 40px',
            }}
        >
            <h1 style={{ marginTop: 0, marginBottom: '16px', color: '#0f172a' }}>
                Publicaciones
            </h1>

            {/* Mensajes claros de estado: creada, editada, eliminada, sin datos o error */}
            {alert && (
                <AlertMessage
                    type={alert.type}
                    message={alert.message}
                    onClose={() => setAlert(null)}
                />
            )}

            {/* Formulario reutilizable para crear o editar publicaciones */}
            <PostForm
                initialValues={editingPost}
                onSubmitPost={handleSavePost}
                onCancel={() => setEditingPost(null)}
                isSubmitting={isSubmitting}
            />

            {/* Listado de publicaciones o estados de carga / vacío */}
            {loading ? (
                <p style={{ color: '#475569' }}>Cargando publicaciones...</p>
            ) : posts.length === 0 ? (
                <AlertMessage
                    type="warning"
                    message="No hay datos de publicaciones disponibles."
                />
            ) : (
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
                            <div
                                style={{
                                    display: 'flex',
                                    justifyContent: 'space-between',
                                    alignItems: 'flex-start',
                                    gap: '12px',
                                    flexWrap: 'wrap',
                                    marginBottom: '8px',
                                }}
                            >
                                <div>
                                    <span
                                        style={{
                                            fontSize: '0.8rem',
                                            color: '#64748b',
                                            fontWeight: '600',
                                        }}
                                    >
                                        Post #{post.id} · Usuario #{post.userId}
                                    </span>
                                    <h2
                                        style={{
                                            margin: '4px 0 0',
                                            fontSize: '1.15rem',
                                            color: '#0f172a',
                                        }}
                                    >
                                        {post.title}
                                    </h2>
                                </div>

                                {/* Botones para editar o eliminar la publicación */}
                                <div style={{ display: 'flex', gap: '8px' }}>
                                    <button
                                        type="button"
                                        onClick={() => handleStartEdit(post)}
                                        disabled={isSubmitting}
                                        style={{
                                            backgroundColor: '#f59e0b',
                                            color: '#ffffff',
                                            border: 'none',
                                            padding: '8px 12px',
                                            borderRadius: '6px',
                                            fontWeight: '600',
                                            cursor: 'pointer',
                                        }}
                                    >
                                        Editar
                                    </button>

                                    <button
                                        type="button"
                                        onClick={() => handleDeletePost(post.id)}
                                        disabled={isSubmitting}
                                        style={{
                                            backgroundColor: '#dc2626',
                                            color: '#ffffff',
                                            border: 'none',
                                            padding: '8px 12px',
                                            borderRadius: '6px',
                                            fontWeight: '600',
                                            cursor: 'pointer',
                                        }}
                                    >
                                        Eliminar
                                    </button>
                                </div>
                            </div>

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

export default Posts;