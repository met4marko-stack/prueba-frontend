import { z } from 'zod';

// Esquema para una Publicación 
export const PostSchema = z.object({
  userId: z.number(),
  id: z.number(),
  title: z.string(),
  body: z.string(),
});

// Esquema para un Comentario
export const CommentSchema = z.object({
  postId: z.number(),
  id: z.number(),
  name: z.string(),
  email: z.string().email(),
  body: z.string(),
});

// Esquema para un Usuario 
export const UserSchema = z.object({
  id: z.number(),
  name: z.string(),
  username: z.string(),
  email: z.string(),
});

// Validar que las respuestas sean Listas
export const PostsArraySchema = z.array(PostSchema);
export const CommentsArraySchema = z.array(CommentSchema);
export const UsersArraySchema = z.array(UserSchema);