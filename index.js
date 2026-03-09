require("dotenv").config();
const express = require('express');
const cors = require('cors');

const { getConnection } = require('./db/db-connection-mongo.js');

const app = express();
const port = process.env.PORT || 4000;
// Middleware
app.use(cors());
app.use(express.json());

app.use('/api/generos', require('./routes/genero'));

getConnection();

app.listen(port, () => {
    console.log(`🚀 Servidor corriendo en el puerto ${port}`);
});