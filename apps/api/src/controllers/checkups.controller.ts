import type { FastifyReply, FastifyRequest } from 'fastify';
import { createCheckup } from '../services/checkups.service';
import { successResponse } from '../utils/apiResponse';

export async function createCheckupController(
  request: FastifyRequest,
  reply: FastifyReply
) {
  const result = await createCheckup(request.body);
  return reply.status(201).send(successResponse(result));
}
