const express = require('express');
const router = express.Router();

router.get('/', (req, res) => {
    res.json({ ruta: 'productos', mensaje: 'Lista de productos' });
});

module.exports = router;
