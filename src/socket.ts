import { appEnv } from 'Lib/appConfig';
import { appStore } from 'Lib/appStore';
import { io } from 'socket.io-client';

export const socket = io(appEnv.VITE_REST_API_BASE_URL, {
  autoConnect: false,
  auth: { token: appStore.get().loginResponse?.token },
  transports: ['websocket'],
});
