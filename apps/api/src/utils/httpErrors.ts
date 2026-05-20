import type { ZodError } from 'zod';

export class ValidationError extends Error {
  readonly code = 'VALIDATION_ERROR';
  readonly statusCode = 400;
  readonly fields: Record<string, string>;

  constructor(fields: Record<string, string>) {
    super('Data check-up belum lengkap atau tidak valid.');
    this.name = 'ValidationError';
    this.fields = fields;
  }
}

export function zodErrorToFieldErrors(error: ZodError): Record<string, string> {
  const fields: Record<string, string> = {};

  for (const issue of error.issues) {
    const key = issue.path.length > 0 ? issue.path.join('.') : 'body';
    if (fields[key] === undefined) {
      fields[key] = issue.message;
    }
  }

  return fields;
}
