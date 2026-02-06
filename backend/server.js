const express = require('express');
const cors = require('cors');
const path = require('path');

const loginRoutes = require('./routes/login');
const clientesRoutes = require('./routes/clientes');
const servicosRoutes = require('./routes/servicos');
const agendamentosRoutes = require('./routes/agendamentos');

const app = express();

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use('/login', loginRoutes);
app.use('/clientes', clientesRoutes);
app.use('/servicos', servicosRoutes);
app.use('/agendamentos', agendamentosRoutes);

// frontend
app.use(express.static(path.join(__dirname, '../frontend')));

app.get('/', (req, res) => {
    res.send('API de agendamento rodando 🚀');
});

app.listen(3000, () => {
    console.log('Servidor rodando na porta 3000');
});