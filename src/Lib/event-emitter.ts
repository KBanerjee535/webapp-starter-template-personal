import { createNanoEvents } from 'nanoevents';

const appEmitter = createNanoEvents();

export enum AppEmitTypes {
  UNAUTHENTICATED = 'UNAUTHENTICATED',
  UNAUTHORIZED = 'UNAUTHORIZED',
  SESSION_EXPIRED = 'SESSION_EXPIRED',
  API_UN_AVAILABLE = 'API_UN_AVAILABLE',
  NO_WORKSPACE_AVAILABLE = 'NO_WORKSPACE_AVAILABLE',
}

export default appEmitter;
