const express = require('express');
const mysql = require('mysql2');
const cors = require('cors');
const path = require('path');

const app = express();
app.use(cors()); 
app.use(express.json());

const dbMaestro = mysql.createConnection({
    host: 'localhost',
    port: 3306,
    user: 'root',
    password: 'password',
    database: 'recetasdb'
});

const dbEsclavo = mysql.createConnection({
    host: 'localhost',
    port: 3307,
    user: 'root',
    password: 'password',
    database: 'recetasdb'
});

app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'index.html'));
});

app.get('/api/recetas', (req, res) => {
    dbEsclavo.query('SELECT * FROM recetas ORDER BY id DESC', (err, results) => {
        if (err) return res.status(500).json({ error: err.message });
        res.json(results);
    });
});

app.post('/api/recetas', (req, res) => {
    const { nombre_plato, ingredientes, cantidades, especificaciones } = req.body;
    const sql = 'INSERT INTO recetas (nombre_plato, ingredientes, cantidades, especificaciones) VALUES (?, ?, ?, ?)';
    dbMaestro.query(sql, [nombre_plato, ingredientes, cantidades, especificaciones], (err, result) => {
        if (err) return res.status(500).json({ error: err.message });
        res.json({ id: result.insertId });
    });
});

app.put('/api/recetas/:id', (req, res) => {
    const { id } = req.params;
    const { nombre_plato, ingredientes, cantidades, especificaciones } = req.body;
    const sql = 'UPDATE recetas SET nombre_plato = ?, ingredientes = ?, cantidades = ?, especificaciones = ? WHERE id = ?';
    dbMaestro.query(sql, [nombre_plato, ingredientes, cantidades, especificaciones, id], (err, result) => {
        if (err) return res.status(500).json({ error: err.message });
        res.json({ message: 'Éxito' });
    });
});

app.delete('/api/recetas/:id', (req, res) => {
    const { id } = req.params;
    dbMaestro.query('DELETE FROM recetas WHERE id = ?', [id], (err, result) => {
        if (err) return res.status(500).json({ error: err.message });
        res.json({ message: 'Éxito' });
    });
});

const PORT = 5000;
app.listen(PORT, () => {
    console.log(`🚀 Servidor unificado corriendo en http://localhost:${PORT}`);
});
