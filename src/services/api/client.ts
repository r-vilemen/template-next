type HttpMethod = "GET" | "POST" | "PUT" | "PATCH" | "DELETE";

type RequestInterceptor = (url: string, init: RequestInit) => void | Promise<void>;

type ResponseInterceptor = (url: string, response: Response) => void | Promise<void>;

export interface ApiRequestOptions {
  body?: unknown;
  headers?: HeadersInit;
  signal?: AbortSignal;
  timeout?: number;
  isFormData?: boolean;
}

export class ApiError extends Error {
  constructor(
    public readonly status: number,
    message: string,
    public readonly details?: unknown,
  ) {
    super(message);
    this.name = "ApiError";
  }
}

const BASE_URL = process.env.NEXT_PUBLIC_API_URL ?? "";
const DEFAULT_TIMEOUT = 15000;

let authToken: string | null = null;
let onUnauthorized: (() => void) | null = null;

const requestInterceptors = new Set<RequestInterceptor>();
const responseInterceptors = new Set<ResponseInterceptor>();

export const setAuthToken = (token: string | null) => {
  authToken = token;
};

export const setOnUnauthorized = (handler: (() => void) | null) => {
  onUnauthorized = handler;
};

const buildUrl = (path: string): string =>
  /^https?:\/\//.test(path) ? path : `${BASE_URL.replace(/\/+$/, "")}/${path.replace(/^\/+/, "")}`;

const buildInit = (method: HttpMethod, options: ApiRequestOptions): RequestInit => {
  const headers = new Headers(options.headers);

  if (!options.isFormData && options.body !== undefined) {
    headers.set("Content-Type", "application/json");
  }
  if (authToken) {
    headers.set("Authorization", `Bearer ${authToken}`);
  }

  return {
    method,
    headers,
    body:
      options.body === undefined
        ? undefined
        : options.isFormData
          ? (options.body as FormData)
          : JSON.stringify(options.body),
  };
};

const parseResponse = async (response: Response): Promise<unknown> => {
  if (response.status === 204) {
    return undefined;
  }
  const contentType = response.headers.get("content-type");
  if (contentType?.includes("application/json")) {
    return response.json();
  }
  return response.text();
};

const extractErrorMessage = (data: unknown, fallback: string): string => {
  if (data && typeof data === "object" && "message" in data && typeof data.message === "string") {
    return data.message;
  }
  return fallback;
};

async function request<T>(
  method: HttpMethod,
  path: string,
  options: ApiRequestOptions = {},
): Promise<T> {
  const url = buildUrl(path);
  const init = buildInit(method, options);
  const controller = new AbortController();
  const timeout = options.timeout ?? DEFAULT_TIMEOUT;
  const timeoutId = setTimeout(() => controller.abort(), timeout);

  try {
    if (options.signal) {
      options.signal.addEventListener("abort", () => controller.abort());
    }

    for (const interceptor of requestInterceptors) {
      await interceptor(url, init);
    }

    const response = await fetch(url, { ...init, signal: controller.signal });

    for (const interceptor of responseInterceptors) {
      await interceptor(url, response);
    }

    if (response.status === 401) {
      onUnauthorized?.();
    }

    const data = await parseResponse(response);

    if (!response.ok) {
      throw new ApiError(response.status, extractErrorMessage(data, response.statusText), data);
    }

    return data as T;
  } catch (error) {
    if (error instanceof ApiError) {
      throw error;
    }

    if (error instanceof DOMException && error.name === "AbortError") {
      throw new ApiError(408, `A requisição excedeu o tempo limite de ${timeout}ms`);
    }

    throw new ApiError(0, "Falha de conexão com o servidor", error);
  } finally {
    clearTimeout(timeoutId);
  }
}

export const api = {
  get: <T>(path: string, options?: ApiRequestOptions) => request<T>("GET", path, options),
  post: <T>(path: string, body?: unknown, options?: ApiRequestOptions) =>
    request<T>("POST", path, { ...options, body }),
  put: <T>(path: string, body?: unknown, options?: ApiRequestOptions) =>
    request<T>("PUT", path, { ...options, body }),
  patch: <T>(path: string, body?: unknown, options?: ApiRequestOptions) =>
    request<T>("PATCH", path, { ...options, body }),
  delete: <T>(path: string, body?: unknown, options?: ApiRequestOptions) =>
    request<T>("DELETE", path, { ...options, body }),
  interceptors: {
    request: {
      register: (interceptor: RequestInterceptor) => requestInterceptors.add(interceptor),
    },
    response: {
      register: (interceptor: ResponseInterceptor) => responseInterceptors.add(interceptor),
    },
  },
};
