import express from 'express'
//importamos los modelos
import usersModel from './models/usersModel.js'
import postsModel from './models/postsModel.js'
import likesModel from './models/likesModel.js'
import commentsModel from './models/commentsModel.js'
//importamos la conexion a la base de datos, sequelize
import Sequelize from './database/connection.js'
//importamos los routers
import UsersRoutes from './routes/UsersRoutes.js'
import PostsRoutes from './routes/PostsRoutes.js'

Sequelize.sync({force: false})
.then(() => {
    console.log("Modelos sincronizados con exito")
})
.catch(error => {
    console.error('Error al sincronizar los modelos:', error)
})

const app = express()

app.use(express.json())
app.use('/api', UsersRoutes)
app.use('/api', PostsRoutes)


export default app