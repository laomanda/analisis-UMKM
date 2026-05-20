import type { FastifyInstance } from 'fastify';
import { createCheckupController } from '../controllers/checkups.controller';

export async function registerCheckupsRoutes(fastify: FastifyInstance) {
  fastify.post('/checkups', createCheckupController);
}

export default registerCheckupsRoutes;
