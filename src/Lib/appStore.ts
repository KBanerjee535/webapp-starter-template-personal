import { CurrentUserResponse, CurrentUserWorkspace, GetUserRole, LoginResponse, RolePrivilegeResponse } from 'gql/graphql';
import appConfig from './appConfig';

interface SessionStore {
  sessionUrl: string;
}

export interface AppStore {
  loginResponse?: null | LoginResponse;
  currentUser?: CurrentUserResponse | null;
  selectedWorkSpace: CurrentUserWorkspace | null;
  listWorkspaceFetched: boolean;
  privileges: RolePrivilegeResponse[] | null;
  roles: GetUserRole[] | null;
}

const defaultStore: AppStore = {
  currentUser: null,
  selectedWorkSpace: null,
  listWorkspaceFetched: false,
  privileges: null,
  roles: null,
};

const defaultSessionStore: SessionStore = {
  sessionUrl: '',
};

export const appStore = {
  get: (): AppStore => {
    const data = localStorage.getItem(appConfig.storage.store);
    if (data) {
      try {
        return JSON.parse(data);
      } catch (e) {
        console.log(e);
        return defaultStore;
      }
    }
    return defaultStore;
  },

  getSession: (): SessionStore => {
    const sessionData = sessionStorage.getItem(appConfig.sessionStorage.url);
    if (sessionData) {
      try {
        return JSON.parse(sessionData);
      } catch (e) {
        console.log(e);
        return defaultSessionStore;
      }
    }
    return defaultSessionStore;
  },

  set: (store: AppStore) => {
    localStorage.setItem(appConfig.storage.store, JSON.stringify(store));
  },

  setSesssion: (store: SessionStore) => {
    sessionStorage.setItem(appConfig.sessionStorage.url, JSON.stringify(store));
  },

  clear: () => {
    localStorage.removeItem(appConfig.storage.store);
  },

  clearSession: () => {
    sessionStorage.removeItem(appConfig.sessionStorage.url);
  },
};
