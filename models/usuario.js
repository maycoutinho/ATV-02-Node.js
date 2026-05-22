import Sequelize from "sequelize";
import connection from "../config/sequelize-config.js";

const Usuario = connection.define('usuarios', {
    email: {
        type: Sequelize.STRING,
        allowNull: false,
        unique: true
    },
    senha: {
        type: Sequelize.STRING,
        allowNull: false
    }
});

Usuario.sync({ force: false });

export default Usuario;