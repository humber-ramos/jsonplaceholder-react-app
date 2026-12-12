const BASE_URL = 'https://jsonplaceholder.typicode.com';

async function handleResponse(response) {
    if (!response.ok) {
        throw new Error(`Error HTTP: ${response.status}`);
    }
    return response.json();
}

// Obtener todos los usuarios (GET /users)
export async function getUsers() {
    const response = await fetch(`${BASE_URL}/users`);
    return handleResponse(response);
}

// Obtener todas las publicaciones (GET /posts)
export async function getPosts() {
    const response = await fetch(`${BASE_URL}/posts`);
    return handleResponse(response);
}

// Obtener publicaciones filtradas por usuario (GET /posts?userId=...)
export async function getPostsByUser(userId) {
    const response = await fetch(`${BASE_URL}/posts?userId=${userId}`);
    return handleResponse(response);
}

// Crear una nueva publicación (POST /posts)
export async function createPost(postData) {
    const response = await fetch(`${BASE_URL}/posts`, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json; charset=UTF-8',
        },
        body: JSON.stringify(postData),
    });
    return handleResponse(response);
}

// Editar una publicación existente (PUT /posts/:id)
export async function updatePost(id, postData) {
    const response = await fetch(`${BASE_URL}/posts/${id}`, {
        method: 'PUT',
        headers: {
            'Content-Type': 'application/json; charset=UTF-8',
        },
        body: JSON.stringify(postData),
    });
    return handleResponse(response);
}

// Eliminar una publicación (DELETE /posts/:id)
export async function deletePost(id) {
    const response = await fetch(`${BASE_URL}/posts/${id}`, {
        method: 'DELETE',
    });
    return handleResponse(response);
}