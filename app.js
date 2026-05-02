const express = require('express');
const app = express();
const PORT = 9000;

// Servir archivos estáticos
app.use(express.static('public'));

// Importar rutas
const clientes = require('./routes/clientes');
const productos = require('./routes/productos');

app.use('/clientes', clientes);
app.use('/productos', productos);

app.get('/', (req, res) => {
    res.send('<h1>¡App corriendo en Docker!</h1>');
});

app.listen(PORT, () => {
    console.log(`Servidor corriendo en http://localhost:${PORT}`);
});
