import PostModel from '../models/postsModel.js'
import UserModel from '../models/usersModel.js'

// Crear un post
export const createPost = async (req, res) => {
    try {
        const { content, date, user_id } = req.body
        const newPost = await PostModel.create({ content, date, user_id })
        res.status(201).json({ message: "Post creado con éxito", newPost })
    } catch (error) {
        console.error('Error creating post:', error)
        res.status(500).json({ error: error.message })
    }
}

// Obtener todos los posts
export const getPosts = async (req, res) => {
    try {
        const posts = PostModel.findAll({
            include: [{ model: UserModel, attributes: ['username', 'email'] }]
        })
        res.status(200).json(posts)
    } catch (error) {
        console.error('Error getting posts:', error)
        res.status(500).json({ error: error.message })
    }
}

// Obtener un post por ID
export const getPostById = async (req, res) => {
    try {
        const { id } = req.params
        const post = await PostModel.findByPk(id, {
            include: [{ model: UserModel, attributes: ['username', 'email'] }]
        })
        if (post) {
            res.status(200).json(post)
        } 
        else {
            res.status(404).json({ error: 'Post no encontrado' })
        }
    } catch (error) {
        console.error('Error getting post:', error)
        res.status(500).json({ error: error.message })
    }
}

// Actualizar un post
export const updatePost = async (req, res) => {
    try {
        const { id } = req.params
        const { content, date, user_id } = req.body
        const post = await PostModel.findByPk(id)
        if (post) {
            post.content = content
            post.date = date
            post.user_id = user_id
            await post.save()
            res.status(200).json({ message: "Post actualizado con éxito", post })
        } 
        else {
            res.status(404).json({ error: 'Post no encontrado' })
        }
    } catch (error) {
        console.error('Error updating post:', error)
        res.status(500).json({ error: error.message })
    }
}

// Eliminar un post
export const deletePost = async (req, res) => {
    try {
        const { id } = req.params
        const post = await PostModel.findByPk(id)
        if (post) {
            await post.destroy()
            res.status(204).json({ message: 'Post eliminado' })
        } 
        else {
            res.status(404).json({ error: 'Post no encontrado' })
        }
    } catch (error) {
        console.error('Error deleting post:', error)
        res.status(500).json({ error: error.message })
    }
}