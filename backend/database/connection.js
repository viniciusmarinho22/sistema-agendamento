const mysql = require('mysql2');

const connection = mysql.createConnection({
    host: 'localhost',
    user: 'pi_user',
    password: '123456',
    database: 'agendamento_db'
});

connection.connect((err) => {
    if(err){
    console.error('Erro ao conectar ao MySQL: ',err);
    } else {
    console.log('Conectado ao MySQL com sucesso');
    }
});

module.exports = connection;