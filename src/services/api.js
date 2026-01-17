import { 
  PostsArraySchema, 
  CommentsArraySchema, 
  UsersArraySchema, 
  PostSchema 
} from '../schemas/index';

const BASE_URL = 'https://jsonplaceholder.typicode.com';

const fetchData = async (url, schema, errorMessage) => {
  try {
    const response = await fetch(url);
    if (!response.ok) throw new Error(`Error HTTP: ${response.status}`);
    
    const data = await response.json();    
    const validation = schema.safeParse(data);
    
    if (!validation.success) {
      console.error("Error de validación Zod:", validation.error);
      throw new Error("La API devolvió datos con formato incorrecto");
    }
    
    return validation.data;
  } catch (error) {
    console.error(errorMessage, error);
    return null; 
  }
};

// Obtener todas las publicaciones
export const getPosts = async () => {
  return await fetchData(`${BASE_URL}/posts`, PostsArraySchema, "Error obteniendo posts");
};

// Obtener una sola publicación
export const getPostById = async (id) => {
  return await fetchData(`${BASE_URL}/posts/${id}`, PostSchema, "Error obteniendo el post");
};

// Obtener comentarios de una publicación
export const getCommentsByPostId = async (postId) => {
  return await fetchData(
    `${BASE_URL}/posts/${postId}/comments`, 
    CommentsArraySchema, 
    "Error obteniendo comentarios"
  );
};

// 4. Obtener usuarios 
export const getUsers = async () => {
  return await fetchData(`${BASE_URL}/users`, UsersArraySchema, "Error obteniendo usuarios");
};