import type { FastifyRequest } from 'fastify';

export async function optionalAuth(request: FastifyRequest) {
  const authorization = request.headers.authorization;
  const token = authorization?.startsWith('Bearer ') ? authorization.slice('Bearer '.length) : null;

  if (!token) {
    return;
  }

  // TODO: Firebase Admin verify token optional.
}
