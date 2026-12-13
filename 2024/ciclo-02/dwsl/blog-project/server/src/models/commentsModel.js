import { DataTypes, DATE } from "sequelize";
import  sequelize  from "../database/connection.js";
import usersModel from "./usersModel.js";
import postsModel from "./postsModel.js";

const commentsModel = sequelize.define("comments",
    {
        content:{
            type: DataTypes.STRING,
            allowNull: false
        },
        date:{
            type: DataTypes.DATE,
            allowNull: false
        }
    }
)

commentsModel.belongsTo(usersModel,{foreingKey: "user_id"})
commentsModel.belongsTo(postsModel,{foreingKey: "post_id"})
export default commentsModel