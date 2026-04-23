const mysql = require('mysql2');

const connection = mysql.createPool({
    host: 'localhost',
    user: 'root',
    database: 'school_management_sytem',
    password: '',
    port: 3306,
    connectionLimit: 10,
    waitForConnections: true
})

module.exports = connection.promise();