const express = require('express');
const router = express.Router();
const connection = require('../database/connection');

// listar agendamentos (com join)
router.get('/', (req, res) => {
    const sql = `
        SELECT
            a.id,
            DATE_FORMAT(a.data, '%d/%m/%Y') AS data,
            a.horario,
            a.status,
            c.nome AS cliente,
            s.nome AS servico
        FROM agendamentos a
        JOIN clientes c ON a.cliente_id = c.id
        JOIN servicos s ON a.servico_id = s.id
    `;

    connection.query(sql, (err, results) => {
        if (err) {
            return res.status(500).json(err);
        }
        res.json(results);
    });
});

// cadastrar agendamento
router.post('/', (req, res) => {
    const { data, horario, status, cliente_id, servico_id } = req.body;

    if (!data || !horario || !cliente_id || !servico_id) {
        return res.status(400).json({ error: 'Dados incompletos!' });
    }

    const sql = `
        INSERT INTO agendamentos (data, horario, status, cliente_id, servico_id)
        VALUES (?, ?, ?, ?, ?)
    `;

    connection.query(
        sql,
        [data, horario, status || 'Agendado', cliente_id, servico_id],
        (err) => {
            if (err) {
                return res.status(500).json(err);
            }

            res.status(201).json({
                message: 'Agendamento realizado com sucesso!'
            });
        }
    );
});

module.exports = router;