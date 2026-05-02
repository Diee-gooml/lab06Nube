const express = require('express');
const router = express.Router();

router.get('/', (req, res) => {
    res.json({ ruta: 'clientes', mensaje: 'Lista de clientes' });
});

module.exports = router;
