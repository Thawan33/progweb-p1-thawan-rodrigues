
import express from 'express';
import cors from 'cors';
import disciplinasRouter from './routes/disciplinas.js';
import atividadesRouter from './routes/atividades.js';
import { logger } from './middleware/logger.js';
import { errorHandler } from './middleware/errorHandler.js';

const app = express();

const origensPermitidas = (
  process.env.CORS_ORIGIN ??
  'http://localhost:5500,http://127.0.0.1:5500'
)
  .split(',')
  .map(origem => origem.trim())
  .filter(Boolean);

app.use(cors({
  origin: origensPermitidas
}));
// --- Middleware global (antes das rotas) ---
app.use(express.json());
app.use(logger);

// --- Health check ---
app.get('/', (req, res) => {
  res.json({
    api: 'PrazoZero API',
    versao: '1.0.0',
    rotas: ['/disciplinas', '/atividades'],
  });
});

// --- Rotas ---
app.use('/disciplinas', disciplinasRouter);
app.use('/atividades', atividadesRouter);

// --- 404 para rotas que não existem ---
app.use((req, res) => {
  res.status(404).json({ erro: `Rota ${req.method} ${req.url} não existe` });
});

// --- Tratador de erro: SEMPRE o último ---
app.use(errorHandler);

export default app;
