import express from 'express'
import { createPost, updatePost, getPosts, getPostById, deletePost } from '../controllers/PostController.js'



const router = express.Router()

// Crear un post
router.post('/posts', createPost)
// Obtener todos los posts
router.get('/posts', getPosts)
// Obtener un post por ID
router.get('/posts/:id', getPostById)
// Actualizar un post
router.put('/posts/:id', updatePost)
// Eliminar un post
router.delete('/posts/:id', deletePost)

export default router