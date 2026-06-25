const express = require('express');
require('dotenv').config();
const app = express();
const PORT = process.env.PORT || 3000;
const APP_NAME = process.env.APP_NAME || 'API Web';
const APP_ENV = process.env.NODE_ENV || 'desarrollo';

//Ruta principal
app.get('/', (req, res) => {
    res.status(200).json({
        mensaje: 'Api funcionando',
        aplicacion: APP_NAME,
        entorno: APP_ENV
    });
});

//Verificar entorno
app.get('/api/entorno', (req, res) => {
    res.status(200).json({
        aplicacion: APP_NAME,
        entorno: APP_ENV,
        puerto: PORT,
        descripcion: 'Ruta para verificar el entorno'
    });
});

//Simular proyecto
app.get('/api/proyecto', (req, res) => {
    res.status(200).json({
        aplicacion: APP_NAME,
        modulo: 'Arquitectura Web',
        tema: 'Control de versiones y entorno',
        tecnologias: ['Node.js', 'Express', 'Dotenv', 'Git', 'GitHub']
    });
});
app.use((req, res) => {
    res.status(404).json({
        mensaje: 'Ruta no entontrado.',
        ruta: req.originalUrl
    });
});
app.listen(PORT, () => {
    console.log(`${APP_NAME} ejecutandose en http://localhost:${PORT}`);
    console.log(`Entorno actual: ${APP_ENV}`);
});