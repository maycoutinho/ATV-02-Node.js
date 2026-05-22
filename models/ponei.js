import Sequelize from "sequelize";
import connection from "../config/sequelize-config.js";

const Ponei = connection.define('poneis', {
    nome: {
        type: Sequelize.STRING,
        allowNull: false
    },
    tipo: {
        type: Sequelize.STRING,
        allowNull: false
    },
    elemento: {
        type: Sequelize.STRING,
        allowNull: false
    },
    imagem: {
        type: Sequelize.TEXT('long'),
        allowNull: false
    }
});
Ponei.sync({ force: false });

export default Ponei;