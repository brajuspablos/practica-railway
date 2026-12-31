const express = require('express');
const mysql = require('mysql2/promise');

const app = express();
if (!process.env.MYSQL_URL) throw new Error('Falta configurar MYSQL_URL');
const db = mysql.createPool(process.env.MYSQL_URL);

// Express entrega el HTML, el CSS y el JS al navegador.
app.use(express.static('public'));

// Solo el servidor se conecta a MySQL.
app.get('/api/productos', async (req, res) => {
  try {
    const [productos] = await db.query('SELECT nombre, precio FROM productos ORDER BY id');
    res.json(productos);
  } catch (error) {
    console.error(error.code);
    res.status(500).json({ error: 'No se pudieron consultar los productos' });
  }
});

app.listen(process.env.PORT || 3000, '0.0.0.0');
