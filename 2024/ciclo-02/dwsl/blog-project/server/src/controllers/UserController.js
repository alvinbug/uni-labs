import usersModel from '../models/usersModel.js'

//crear usuario
export const createUser = async (req, res) => {
    try {
        const { username, email, password } = req.body
        const newUser = await usersModel.create({ username, email, password })
        res.status(201).json({message: 'Usuario creado con exito', newUser})
    }catch(error) {
       console.error('Error al crear usuario:', error)
       
       res.status(500).json({error: error.message})
    }
}
//obtener todos los usuarios
export const getUsers = async (req, res) => {
    try {
        const users = await usersModel.findAll()
        res.status(200).json(users)
    }catch(error) {
        res.status(500).json({error: error.message})
    }
}


// obtener usuario por id
export const getUserById = async (req, res) => {
    try {
        const { id } = req.params
        const user = await usersModel.findByPk(id)
        if (user) {
            res.status(200).json(user)
        }else {
            res.status(404).json({error: 'Usuario no encontrado'})
        }
    }catch(error) {
        res.status(500).json({error: error.message})
    }
}

//actualizar usuario
export const updateUser = async (req, res) => {
    try {
        const { id } = req.params
        const { username, email, password } = req.body
        const user = await usersModel.findByPk(id)
        if (user) {
            user.username = username
            user.email = email
            user.password = password
            await user.save()
            res.status(200).json({message: 'Usuario actualizado con exito', user})
        }else {
            res.status(404).json({error: 'Usuario no encontrado'})
        }
        res.status(200).json({message: 'Usuario actualizado con exito', user})
    }catch(error) {
        res.status(500).json({error: error.message})
    }
}

//Eliminar usuario
export const deleteUser = async (req, res) => {
    try {
        const { id } = req.params
        const user = await usersModel.findByPk(id)
        if (user) {
            await user.destroy()
            res.status(200).json({message: 'Usuario eliminado con exito'})
        }else {
            res.status(404).json({error: 'Usuario no encontrado'})
        }
    }catch(error) {
        res.status(500).json({error: error.message})
    }
}