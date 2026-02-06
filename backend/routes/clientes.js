const express = require('express');
const router = express.Router();
const connection = require('../database/connection');

// listar clientes
router.get('/', (req, res) => {
    connection.query('SELECT * FROM clientes', (err, results) => {
        if (err) {
            return res.status(500).json(err);
        }
        res.json(results);
    });
});

// cadastrar cliente
router.post('/', (req, res) => {
    const { nome, telefone, email } = req.body;

    if (!nome || !telefone || !email) {
        return res.status(400).json({ message: 'Dados incompletos' });
    }

    const sql = 'INSERT INTO clientes (nome, telefone, email) VALUES (?,?,?)';

    connection.query(sql, [nome, telefone, email], (err, result) => {
        if (err) return res.status(500).json(err);

        res.status(201).json({
            message: 'Cliente cadastrado com sucesso!',
            id: result.insertId
        });
    });
});

module.exports = router;