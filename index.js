import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import routes from './controllers/SiteController.js';
import connection from './config/sequelize-config.js';
import Ponei from './models/Ponei.js';

const app = express();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));
app.use(express.static(path.join(__dirname, 'public')));

app.use(express.urlencoded({ limit: '50mb', extended: true }));
app.use(express.json({ limit: '50mb' }));

connection.authenticate().then(() => {
    console.log("Conexão com o banco de dados feita com sucesso!");
    connection.query(`CREATE DATABASE IF NOT EXISTS portal_ponyville;`).then(() => {
        console.log("Banco de dados 'portal_ponyville' verificado/criado.");
        
        Ponei.findAll().then(personagens => {
            if (personagens.length === 0) {
                Ponei.bulkCreate([
                    { nome: "Twilight Sparkle", tipo: "Alicórnio", elemento: "Magia", imagem: "/imgs/twilight_site.jpg" },
                    { nome: "Fluttershy", tipo: "Pégaso", elemento: "Bondade", imagem: "/imgs/fluttershy_site.jpg" },
                    { nome: "Applejack", tipo: "Pônei Terrestre", elemento: "Honestidade", imagem: "/imgs/apple_jack_site.jpg" },
                    { nome: "Pinkie Pie", tipo: "Pônei Terrestre", elemento: "Alegria", imagem: "/imgs/pinkie_site.jpg" },
                    { nome: "Rarity", tipo: "Unicórnio", elemento: "Generosidade", imagem: "/imgs/rarity_site.jpg" },
                    { nome: "Rainbow Dash", tipo: "Pégaso", elemento: "Lealdade", imagem: "/imgs/rainbow_site.jpg" }
                ]).then(() => {
                    console.log("Pôneis padrões inseridos com sucesso!");
                });
            }
        });

    }).catch(err => console.log("Erro ao criar banco:", err));
}).catch(err => console.log("Erro ao conectar no banco:", err));

app.use('/', routes);

const port = 8080;
app.listen(port, () => {
    console.log(`Servidor rodando em http://localhost:${port}`);
});