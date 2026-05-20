import type { FastifyError, FastifyReply, FastifyRequest } from 'fastify';
import { errorResponse } from '../utils/apiResponse';
import { ValidationError } from '../utils/httpErrors';

export function errorHandler(error: FastifyError, request: FastifyRequest, reply: FastifyReply) {
  if (error instanceof ValidationError) {
    request.log.warn(error);
    return reply
      .status(error.statusCode)
      .send(errorResponse(error.code, error.message, error.fields));
  }

  if (typeof error.statusCode === 'number' && error.statusCode >= 400 && error.statusCode < 500) {
    request.log.warn(error);
    return reply
      .status(error.statusCode)
      .send(errorResponse('BAD_REQUEST', 'Request tidak valid.'));
  }

  request.log.error(error);
  return reply
    .status(500)
    .send(errorResponse('INTERNAL_SERVER_ERROR', 'Terjadi kesalahan pada server.'));
}
