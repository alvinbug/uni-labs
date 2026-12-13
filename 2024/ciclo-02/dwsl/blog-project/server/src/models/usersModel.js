import { DataTypes } from "sequelize";
import sequelize from "../database/connection.js";

const usersModel = sequelize.define("users",{
    username:{
        type: DataTypes.STRING,
        allowNull: false
    },
    password:{  
        type: DataTypes.STRING,
        allowNull: false
    },
    email:{
        type: DataTypes.STRING,
        allowNull: false,
    }
}, {
    timestamps: false
})


export default usersModel