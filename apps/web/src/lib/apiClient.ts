const API_BASE_URL = (import.meta.env.VITE_API_BASE_URL ?? 'http://localhost:8080').replace(/\/$/, '');

type ApiSuccessResponse<T> = {
  success: true;
  data: T;
};

type ApiErrorResponse = {
  success: false;
  error: {
    code: string;
    message: string;
    fields?: Record<string, string>;
  };
};

type ApiResponse<T> = ApiSuccessResponse<T> | ApiErrorResponse;

export class ApiError extends Error {
  readonly code: string;
  readonly status: number;
  readonly fields?: Record<string, string>;

  constructor({
    code,
    message,
    status,
    fields,
  }: {
    code: string;
    message: string;
    status: number;
    fields?: Record<string, string>;
  }) {
    super(message);
    this.name = 'ApiError';
    this.code = code;
    this.status = status;
    this.fields = fields;
  }
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null;
}

function parseApiResponse<T>(payload: unknown): ApiResponse<T> | null {
  if (!isRecord(payload) || typeof payload.success !== 'boolean') {
    return null;
  }

  if (payload.success === true && 'data' in payload) {
    return payload as ApiSuccessResponse<T>;
  }

  if (payload.success === false && isRecord(payload.error)) {
    return payload as ApiErrorResponse;
  }

  return null;
}

async function parseJsonSafely(response: Response): Promise<unknown> {
  try {
    return await response.json();
  } catch {
    return null;
  }
}

function buildUrl(path: string): string {
  const normalizedPath = path.startsWith('/') ? path : `/${path}`;
  return `${API_BASE_URL}${normalizedPath}`;
}

export async function apiPost<TResponse, TBody>(
  path: string,
  body: TBody
): Promise<TResponse> {
  let response: Response;

  try {
    response = await fetch(buildUrl(path), {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(body),
    });
  } catch {
    throw new ApiError({
      code: 'NETWORK_ERROR',
      message: 'Belum bisa menghubungi server. Pastikan API berjalan, lalu coba lagi.',
      status: 0,
    });
  }

  const payload = parseApiResponse<TResponse>(await parseJsonSafely(response));

  if (!response.ok) {
    throw new ApiError({
      code: payload?.success === false ? payload.error.code : 'REQUEST_FAILED',
      message:
        payload?.success === false
          ? payload.error.message
          : 'Server sedang bermasalah. Coba lagi sebentar lagi.',
      status: response.status,
      fields: payload?.success === false ? payload.error.fields : undefined,
    });
  }

  if (!payload) {
    throw new ApiError({
      code: 'INVALID_RESPONSE',
      message: 'Respons server tidak valid. Coba lagi sebentar lagi.',
      status: response.status,
    });
  }

  if (payload.success === false) {
    throw new ApiError({
      code: payload.error.code,
      message: payload.error.message,
      status: response.status,
      fields: payload.error.fields,
    });
  }

  return payload.data;
}
