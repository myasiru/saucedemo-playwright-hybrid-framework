import { APIRequestContext, APIResponse } from '@playwright/test';
import { envConfig } from '../config/env.config';
import { logger } from '../utils/logger';

export interface RequestOptions {
  headers?: Record<string, string>;
  params?: Record<string, string | number | boolean>;
  data?: unknown;
  timeout?: number;
}

export interface ApiResponse<T = unknown> {
  status: number;
  statusText: string;
  ok: boolean;
  headers: Record<string, string>;
  body: T;
}

export class ApiClient {
  private readonly requestContext: APIRequestContext;
  private readonly baseUrl: string;

  constructor(requestContext: APIRequestContext, baseUrl?: string) {
    this.requestContext = requestContext;
    this.baseUrl = baseUrl || envConfig.baseUrlAPI;
  }

  private resolveUrl(endpoint: string): string {
    if (endpoint.startsWith('http://') || endpoint.startsWith('https://')) {
      return endpoint;
    }
    const cleanBase = this.baseUrl.replace(/\/+$/, '');
    const cleanEndpoint = endpoint.replace(/^\/+/, '');
    return `${cleanBase}/${cleanEndpoint}`;
  }

  private async buildResponse<T>(response: APIResponse): Promise<ApiResponse<T>> {
    const status = response.status();
    const statusText = response.statusText();
    const ok = response.ok();
    const headers = response.headers();

    let body: unknown;
    const contentType = headers['content-type'] || '';

    if (contentType.includes('application/json')) {
      try {
        body = await response.json();
      } catch {
        body = await response.text();
      }
    } else {
      const text = await response.text();
      try {
        body = JSON.parse(text);
      } catch {
        body = text;
      }
    }

    return {
      status,
      statusText,
      ok,
      headers,
      body: body as T,
    };
  }

  async get<T = unknown>(endpoint: string, options?: RequestOptions): Promise<ApiResponse<T>> {
    const url = this.resolveUrl(endpoint);
    logger.info(`GET ${url}`, 'ApiClient');

    const response = await this.requestContext.get(url, {
      headers: options?.headers,
      params: options?.params,
      timeout: options?.timeout,
    });

    const parsed = await this.buildResponse<T>(response);
    logger.info(`GET ${url} -> [${parsed.status}]`, 'ApiClient');
    return parsed;
  }

  async post<T = unknown>(endpoint: string, options?: RequestOptions): Promise<ApiResponse<T>> {
    const url = this.resolveUrl(endpoint);
    logger.info(`POST ${url}`, 'ApiClient');

    const response = await this.requestContext.post(url, {
      headers: {
        'Content-Type': 'application/json',
        ...options?.headers,
      },
      data: options?.data,
      params: options?.params,
      timeout: options?.timeout,
    });

    const parsed = await this.buildResponse<T>(response);
    logger.info(`POST ${url} -> [${parsed.status}]`, 'ApiClient');
    return parsed;
  }

  async put<T = unknown>(endpoint: string, options?: RequestOptions): Promise<ApiResponse<T>> {
    const url = this.resolveUrl(endpoint);
    logger.info(`PUT ${url}`, 'ApiClient');

    const response = await this.requestContext.put(url, {
      headers: {
        'Content-Type': 'application/json',
        ...options?.headers,
      },
      data: options?.data,
      params: options?.params,
      timeout: options?.timeout,
    });

    const parsed = await this.buildResponse<T>(response);
    logger.info(`PUT ${url} -> [${parsed.status}]`, 'ApiClient');
    return parsed;
  }

  async delete<T = unknown>(endpoint: string, options?: RequestOptions): Promise<ApiResponse<T>> {
    const url = this.resolveUrl(endpoint);
    logger.info(`DELETE ${url}`, 'ApiClient');

    const response = await this.requestContext.delete(url, {
      headers: options?.headers,
      params: options?.params,
      timeout: options?.timeout,
    });

    const parsed = await this.buildResponse<T>(response);
    logger.info(`DELETE ${url} -> [${parsed.status}]`, 'ApiClient');
    return parsed;
  }
}
