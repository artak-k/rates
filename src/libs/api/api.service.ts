import { HttpService } from '@nestjs/axios';
import { Injectable } from '@nestjs/common';
import { lastValueFrom, Observable } from 'rxjs';
import {
  ApiRequestHeaders,
  ApiRequestParamsSerializer,
  CallbackResponseData,
  ObjectLike,
} from 'src/types';
import { AxiosRequestConfig, AxiosResponse } from 'axios';

@Injectable()
export class ApiService {
  constructor(private readonly httpService: HttpService) {}

  public async get<T>(
    targetUrl: string,
    headers?: ApiRequestHeaders,
    queryParams?: ObjectLike,
    paramsSerializer?: ApiRequestParamsSerializer,
  ): Promise<T> {
    const config = this.prepareConfig(headers, queryParams, paramsSerializer);
    return this.sendRequest<T>(() => this.httpService.get(targetUrl, config));
  }

  public async post<T>(
    targetUrl: string,
    headers?: ApiRequestHeaders,
    body?: ObjectLike,
    queryParams?: ObjectLike,
    paramsSerializer?: ApiRequestParamsSerializer,
  ): Promise<T> {
    const config = this.prepareConfig(headers, queryParams, paramsSerializer);
    return this.sendRequest<T>(() =>
      this.httpService.post(targetUrl, body, config),
    );
  }

  public async patch<T>(
    targetUrl: string,
    headers?: ApiRequestHeaders,
    body?: ObjectLike,
    queryParams?: ObjectLike,
    paramsSerializer?: ApiRequestParamsSerializer,
  ): Promise<T> {
    const config = this.prepareConfig(headers, queryParams, paramsSerializer);
    return this.sendRequest<T>(() =>
      this.httpService.patch(targetUrl, body, config),
    );
  }

  public async put<T>(
    targetUrl: string,
    headers?: ApiRequestHeaders,
    body?: ObjectLike,
    queryParams?: ObjectLike,
    paramsSerializer?: ApiRequestParamsSerializer,
  ): Promise<T> {
    const config = this.prepareConfig(headers, queryParams, paramsSerializer);
    return this.sendRequest<T>(() =>
      this.httpService.put(targetUrl, body, config),
    );
  }

  public async delete<T>(
    targetUrl: string,
    headers?: ApiRequestHeaders,
    queryParams?: ObjectLike,
    paramsSerializer?: ApiRequestParamsSerializer,
  ): Promise<T> {
    const config = this.prepareConfig(headers, queryParams, paramsSerializer);
    return this.sendRequest<T>(() =>
      this.httpService.delete(targetUrl, config),
    );
  }

  public async sendCallback<RequestData, ResponseData>(
    targetUrl: string,
    headers?: ApiRequestHeaders,
    body?: RequestData,
    queryParams?: ObjectLike,
    paramsSerializer?: ApiRequestParamsSerializer,
  ): Promise<CallbackResponseData<ResponseData>> {
    try {
      const response = await this.rawPost<ResponseData>(
        targetUrl,
        headers,
        body as ObjectLike,
        queryParams,
        paramsSerializer,
        false,
      );

      const status = response?.status;

      if (status < 200 || status > 299) {
        return {
          successful: false,
          errorMessage: `Invalid callback response status ${status} for endpoint: ${targetUrl}`,
        };
      }

      return {
        successful: true,
        responseData: response.data,
      };
    } catch (error: any) {
      return {
        successful: false,
        errorMessage: `Error during callback for endpoint ${targetUrl}: ${(error as Error).message}`,
      };
    }
  }

  public async rawGet<T>(
    targetUrl: string,
    headers?: ApiRequestHeaders,
    queryParams?: ObjectLike,
    paramsSerializer?: ApiRequestParamsSerializer,
    isBearerAuthorization = true,
  ): Promise<AxiosResponse<T>> {
    const config = this.prepareConfig(
      headers,
      queryParams,
      paramsSerializer,
      isBearerAuthorization,
    );
    return this.sendRequestRaw<T>(() =>
      this.httpService.get(targetUrl, config),
    );
  }

  public async rawPost<T>(
    targetUrl: string,
    headers?: ApiRequestHeaders,
    body?: ObjectLike,
    queryParams?: ObjectLike,
    paramsSerializer?: ApiRequestParamsSerializer,
    isBearerAuthorization = true,
  ): Promise<AxiosResponse<T>> {
    const config = this.prepareConfig(
      headers,
      queryParams,
      paramsSerializer,
      isBearerAuthorization,
    );
    return this.sendRequestRaw<T>(() =>
      this.httpService.post(targetUrl, body, config),
    );
  }

  private prepareConfig(
    headers?: ApiRequestHeaders,
    queryParams?: ObjectLike,
    paramsSerializer?: ApiRequestParamsSerializer,
    isBearerAuthorization = true,
  ): AxiosRequestConfig {
    const token = headers?.Authorization;
    return {
      headers: {
        ...headers,
        ...(token && {
          Authorization:
            !isBearerAuthorization || token.startsWith('Bearer')
              ? token
              : `Bearer ${token}`,
        }),
      },
      params: queryParams,
      ...(paramsSerializer && { paramsSerializer }),
    };
  }

  private async sendRequest<T>(
    requestFunction: () => Observable<AxiosResponse>,
  ): Promise<T> {
    const response = await this.sendRequestRaw<T>(requestFunction);
    return response.data;
  }

  private async sendRequestRaw<T>(
    requestFunction: () => Observable<AxiosResponse>,
  ): Promise<AxiosResponse<T>> {
    return await lastValueFrom(requestFunction());
  }
}
