const express = require('express');
const router = express.Router();
const connection = require('../database/connection');

// listar serviços
router.get('/', (req, res) => {
    connection.query('SELECT * FROM servicos', (err, results) => {
        if (err) {
            return res.status(500).json(err);
        }
        res.json(results);
    });
});

// cadastrar serviço
router.post('/', (req, res) => {
    const { nome, duracao, valor } = req.body;

    if (!nome || !duracao || !valor) {
        return res.status(400).json({ message: 'Dados incompletos' });
    }

    const sql = 'INSERT INTO servicos (nome, duracao, valor) VALUES (?,?,?)';

    connection.query(sql, [nome, duracao, valor], (err) => {
        if (err) {
            return res.status(500).json(err);
        }

        res.status(201).json({
            message: 'Serviço cadastrado com sucesso!'
        });
    });
});

module.exports = router;