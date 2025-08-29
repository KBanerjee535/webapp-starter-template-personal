import axios, { AxiosResponse } from 'axios';
import { appEnv } from './appConfig';
import { appStore } from './appStore';
import { errorHandler } from './errorHandler';

const store = appStore.get();

export const AxiosClient = axios.create({
  baseURL: appEnv.VITE_REST_API_BASE_URL,
  headers: {
    Authorization: store.loginResponse ? `Bearer ${store.loginResponse.token}` : '',
    currentworkspaceid: store.selectedWorkSpace?.id || '',
  },
});

AxiosClient.interceptors.response.use(
  (response: AxiosResponse<any, any>) => {
    return response;
  },
  (error) => {
    console.error('Error response:', error.response);
    errorHandler({ error, showToast: true });
    return Promise.reject(error);
  }
);
