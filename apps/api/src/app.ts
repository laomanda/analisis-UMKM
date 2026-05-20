import fastify from 'fastify';
import cors from '@fastify/cors';
import helmet from '@fastify/helmet';
import registerCheckupsRoutes from './routes/checkups.routes';
import { errorHandler } from './middlewares/errorHandler';
import { successResponse } from './utils/apiResponse';
import { env } from './config/env';

export const app = fastify({ logger: true });

const localCorsOrigins = [
  'http://localhost:3000',
  'http://localhost:3001',
  'http://localhost:5173',
  'http://127.0.0.1:3000',
  'http://127.0.0.1:3001',
  'http://127.0.0.1:5173',
];

const allowedCorsOrigins = new Set([...localCorsOrigins, ...env.CORS_ORIGINS]);
const localOriginPattern = /^http:\/\/(localhost|127\.0\.0\.1):\d+$/;

app.register(cors, {
  methods: ['GET', 'POST', 'OPTIONS'],
  origin(origin, callback) {
    if (!origin) {
      callback(null, true);
      return;
    }

    if (allowedCorsOrigins.has(origin)) {
      callback(null, true);
      return;
    }

    if (env.NODE_ENV !== 'production' && localOriginPattern.test(origin)) {
      callback(null, true);
      return;
    }

    callback(new Error('Origin tidak diizinkan oleh CORS.'), false);
  },
});
app.register(helmet);

app.get('/api/health', async () => {
  return successResponse({
    status: 'ok',
    service: 'WarasUsaha API',
  });
});

app.register(registerCheckupsRoutes, { prefix: '/api' });

app.setErrorHandler(errorHandler);
