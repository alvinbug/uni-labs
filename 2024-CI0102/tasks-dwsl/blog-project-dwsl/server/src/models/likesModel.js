import { DataTypes, DATE } from "sequelize";
import  sequelize  from "../database/connection.js";
import usersModel from "./usersModel.js";
import postsModel from "./postsModel.js";


const likesModel = sequelize.define("likes")

likesModel.belongsTo(usersModel,{foreingKey: "user_id"})
likesModel.belongsTo(postsModel,{foreingKey: "post_id"})

export default likesModel