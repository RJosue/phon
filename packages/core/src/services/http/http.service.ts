import axios, { Axios, AxiosRequestConfig, AxiosResponse } from 'axios';

export class HttpService {
  private http: Axios;

  constructor(baseUrl: string) {
    this.http = axios.create({
      baseURL: baseUrl,
    });
  }

  request<T>(config: AxiosRequestConfig): Promise<AxiosResponse<T>> {
    return this.http.request(config);
  }

  get<T>(
    url: string,
    config: Omit<AxiosRequestConfig, 'method'> = {},
    token?: string,
  ) {
    const configuration: AxiosRequestConfig = {
      ...config,
      url,
      method: 'get',
      headers: token
        ? { ...config.headers, Authorization: 'Bearer ' + token }
        : config.headers,
    };
    return this.request<T>(configuration);
  }

  post<T>(
    url: string,
    config: Omit<AxiosRequestConfig, 'method'> = {},
    token?: string,
  ) {
    const configuration: AxiosRequestConfig = {
      ...config,
      url,
      method: 'post',
      headers: token
        ? { ...config.headers, Authorization: 'Bearer ' + token }
        : config.headers,
    };
    return this.request<T>(configuration);
  }
}
