import type { FastifyReply, FastifyRequest } from 'fastify';
import { errorResponse } from '../utils/apiResponse';

export async function requireAuth(request: FastifyRequest, reply: FastifyReply) {
  const authorization = request.headers.authorization;
  const token = authorization?.startsWith('Bearer ') ? authorization.slice('Bearer '.length) : null;

  if (!token) {
    return reply.status(401).send(errorResponse('UNAUTHORIZED', 'Bearer token is required'));
  }

  // TODO: Firebase Admin verify token.
  return undefined;
}
