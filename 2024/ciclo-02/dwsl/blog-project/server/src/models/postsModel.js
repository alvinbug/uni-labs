import { DataTypes } from "sequelize";
import  sequelize  from "../database/connection.js";
import usersModel from "./usersModel.js";


const postsModel = sequelize.define("posts",{
    content:{
        type: DataTypes.STRING,
        allowNull: false
    },
    date:{
        type: DataTypes.DATE,
        allowNull: false
    }
})

postsModel.belongsTo(usersModel,{foreingKey: "user_id"})

export default postsModel