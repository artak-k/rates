import { AxiosRequestConfig } from 'axios';

export type ObjectLike = Record<string, any>;
export const FORWARDED_USER_IP_HEADER = 'x-user-ip';

export type ApiRequestParamsSerializer = (
  params: Record<string, any>,
) => string;
export type ApiRequestHeaders = {
  Authorization?: string;
  [FORWARDED_USER_IP_HEADER]?: string;
} & ObjectLike;

export type ApiRequestParams = {
  targetUrl: string;
  requestConfig: AxiosRequestConfig;
  requestMethod: 'GET' | 'POST' | 'PATCH' | 'PUT' | 'DELETE';
  body?: ObjectLike;
};

export type CallbackResponseData<T> = {
  successful: boolean;
  errorMessage?: string;
  responseData?: T;
};
