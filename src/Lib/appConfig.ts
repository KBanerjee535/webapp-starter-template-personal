import { cleanEnv, str } from 'envalid';

export const appEnv = cleanEnv(import.meta.env, {
  GENERATE_SOURCEMAP: str({ default: 'true' }),
  VITE_API_BASE_URL: str(),
  VITE_REST_API_BASE_URL: str(),
  VITE_RAZORPAY_KEY: str(),
});

const appConfig = {
  applicationName: 'NestKit',
  logoUrl: '/logo192.png',
  storage: {
    user: 'app_user',
    store: 'app_store',
  },
  sessionStorage: {
    url: 'navigation_url',
  },
};

export enum ErrorTypes {
  BAD_REQUEST = 'Bad Request Exception',
  INTERNAL_ERROR = 'INTERNAL_SERVER_ERROR',
  UNAUTHENTICATED = 'UNAUTHENTICATED',
  UNAUTHORIZED = 'UNAUTHORIZED',
  SERVICE_UNAVAILABLE = 'SERVICE_UNAVAILABLE',
  TOKEN_EXPIRED = 'TOKEN_EXPIRED',
}

export default appConfig;
