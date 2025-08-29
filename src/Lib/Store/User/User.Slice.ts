import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { appStore } from 'Lib/appStore';
import { CurrentUserResponse, GetUserRole, RolePrivilegeResponse } from 'gql/graphql';

export interface UserSliceState {
  currentUser?: null | CurrentUserResponse;
  privileges: RolePrivilegeResponse[] | null;
  roles: GetUserRole[] | null;
}

const store = appStore.get();

const initialState: UserSliceState = {
  currentUser: store.currentUser,
  privileges: store.privileges,
  roles: store.roles ?? [],
};

export const userSlice = createSlice({
  name: 'user',
  initialState,
  reducers: {
    setUser: (state, { payload }: { payload: CurrentUserResponse }) => {
      state.currentUser = payload;
      const store = appStore.get();

      if (payload) {
        store.currentUser = payload;
        appStore.set(store);
      } else {
        store.currentUser = null;
        appStore.set(store);
      }
    },
    setUserprivilegesList(state, action: PayloadAction<RolePrivilegeResponse[]>) {
      const store = appStore.get();
      state.privileges = action.payload;
      store.privileges = action.payload;
      appStore.set(store);
    },
    setRoles(state, action: PayloadAction<GetUserRole[]>) {
      const store = appStore.get();
      state.roles = action.payload;
      store.roles = action.payload;
      appStore.set(store);
    },
    userLogout: (state) => {
      state.currentUser = null;
      state.privileges = null;
      state.roles = null;
    },
  },
});

export const userSliceActions = userSlice.actions;
export default userSlice.reducer;
