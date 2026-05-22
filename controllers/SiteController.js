import express from 'express';
import Ponei from '../models/Ponei.js';
import Usuario from '../models/Usuario.js';

const router = express.Router();

let usuarioLogado = null;

function auth(req, res, next) {
    if (usuarioLogado != null) {
        next();
    } else {
        res.redirect('/login');
    }
}

router.get('/login', (req, res) => {
    const erro = req.query.erro ? "E-mail ou senha incorretos!" : null;
    res.render('autenticacao/login', { erro: erro });
});

router.post('/login', (req, res) => {
    const { email, senha } = req.body;
    
    Usuario.findOne({ where: { email: email, senha: senha } }).then(usuario => {
        if (usuario) {
            usuarioLogado = usuario.email;
            res.redirect('/');
        } else {
            res.redirect('/login?erro=1');
        }
    }).catch(() => res.redirect('/login?erro=1'));
});

router.get('/cadastrar', (req, res) => {
    res.render('autenticacao/cadastro');
});

router.post('/cadastrar', (req, res) => {
    const { email, senha } = req.body;
    Usuario.create({
        email: email,
        senha: senha
    }).then(() => {
        res.redirect('/login');
    }).catch(() => {
        res.redirect('/cadastrar');
    });
});

router.get('/logout', (req, res) => {
    usuarioLogado = null;
    res.redirect('/login');
});

router.get('/', auth, (req, res) => {
    res.render('index');
});

router.get('/temporada1', auth, (req, res) => {
    res.render('temporadas/temp1');
});

router.get('/eg/filme', auth, (req, res) => {    
    res.render('eg/filme');
});

router.get('/eg/mini', auth, (req, res) => {
    res.render('eg/mini');
});

router.get('/personagens', auth, (req, res) => {
    Ponei.findAll().then(personagens => {
        res.render('personagens/tabela_personagens', { lista: personagens });
    }).catch(error => {
        console.log("Erro ao buscar personagens:", error);
        res.status(500).send("Erro ao carregar os personagens.");
    });
});

router.get('/personagens/novo', auth, (req, res) => {
    res.render('personagens/cadastro_personagem'); 
});

router.post('/personagens/salvar', auth, (req, res) => {
    const { nome, tipo, elemento, imagem } = req.body;
    Ponei.create({
        nome: nome,
        tipo: tipo,
        elemento: elemento,
        imagem: imagem
    }).then(() => {
        res.redirect('/personagens');
    }).catch(error => {
        console.log("Erro ao salvar pônei:", error);
        res.status(500).send("Erro ao cadastrar o personagem.");
    });
});

router.get('/personagens/editar/:id', auth, (req, res) => {
    const id = req.params.id;
    Ponei.findByPk(id).then(ponei => {
        if (ponei) {
            res.render('personagens/editar_personagem', { ponei: ponei });
        } else {
            res.redirect('/personagens');
        }
    }).catch(error => {
        console.log("Erro ao buscar pônei para edição:", error);
        res.redirect('/personagens');
    });
});

router.post('/personagens/atualizar', auth, (req, res) => {
    const { id, nome, tipo, elemento, imagem } = req.body;
    const dadosAtualizados = { nome, tipo, elemento };
    
    if (imagem && imagem.trim() !== "") {
        dadosAtualizados.imagem = imagem;
    }

    Ponei.update(dadosAtualizados, {
        where: { id: id }
    }).then(() => {
        res.redirect('/personagens');
    }).catch(error => {
        console.log("Erro ao atualizar pônei:", error);
        res.status(500).send("Erro ao atualizar o personagem.");
    });
});

router.get('/personagens/deletar/:id', auth, (req, res) => {
    const id = req.params.id;
    Ponei.destroy({
        where: { id: id }
    }).then(() => {
        res.redirect('/personagens');
    }).catch(error => {
        console.log("Erro ao deletar pônei:", error);
        res.status(500).send("Erro ao remover o personagem.");
    });
});

router.get('/perfil', auth, (req, res) => {
    const dadosUsuario = {
        nome: usuarioLogado,
        membroDesde: "2026",
        biografia: "Estudante de desenvolvimento web, criando um projeto inspirado no universo de My Little Pony.",
        foto: "/imgs/mayra_site.jpg"
    };
    res.render('perfil/perfil', { usuario: dadosUsuario });
});

export default router;