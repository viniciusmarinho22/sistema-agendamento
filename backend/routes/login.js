const express = require('express');
const router = express.Router();

router.post('/', (req, res) => {
    const { usuario, senha } = req.body;

    // login simulado
    if (usuario === 'admin' && senha === '123') {
        return res.json({
            sucesso: true,
            mensagem: 'Login realizado com sucesso'
        });
    }

    return res.status(401).json({
        sucesso: false,
        mensagem: 'Usuário ou senha inválidos'
    });
});

module.exports = router;
