const express = require('express');
const cors = require('cors');

const { PORT, APP_NAME, NODE_ENV } = require('./config/env');
const cursosRoutes = require('./routes/cursos.routes');
const errorHandler = require('./middleware/errorHandler');

const app = express();

app.use(cors());
app.use(express.json());

app.get('/', (req, res) => {
  res.status(200).json({
    mensaje: 'API de TecnoAula Formación funcionando correctamente',
    app: APP_NAME,
    entorno: NODE_ENV,
    endpoints: {
      cursos: '/api/cursos',
      documentacion: '/docs/endpoints.md'
    }
  });
});

app.get('/health', (req, res) => {
  res.status(200).json({
    status: 'OK',
    uptime: process.uptime(),
    timestamp: new Date(),
    entorno: NODE_ENV
  });
});

app.use('/api/cursos', cursosRoutes);

app.use((req, res) => {
  res.status(404).json({
    error: 'Ruta no encontrada'
  });
});

app.use(errorHandler);

app.listen(PORT, () => {
  console.log(`Servidor de ${APP_NAME} funcionando en http://localhost:${PORT}`);
});