import dotenv from 'dotenv';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const configDir = dirname(fileURLToPath(import.meta.url));
const apiRootDir = resolve(configDir, '../..');
const repoRootDir = resolve(apiRootDir, '../..');

dotenv.config({ path: resolve(apiRootDir, '.env') });
dotenv.config({ path: resolve(repoRootDir, '.env') });

function parseCsvEnv(value: string | undefined): string[] {
  if (!value) {
    return [];
  }

  return value
    .split(',')
    .map((item) => item.trim())
    .filter(Boolean);
}

export const env = {
  PORT: Number.parseInt(process.env.PORT ?? '8080', 10),
  NODE_ENV: process.env.NODE_ENV ?? 'development',
  GEMINI_API_KEY: process.env.GEMINI_API_KEY ?? '',
  GEMINI_MODEL: process.env.GEMINI_MODEL ?? 'gemini-2.5-flash',
  CORS_ORIGIN: process.env.CORS_ORIGIN ?? '',
  CORS_ORIGINS: parseCsvEnv(process.env.CORS_ORIGIN),
};
