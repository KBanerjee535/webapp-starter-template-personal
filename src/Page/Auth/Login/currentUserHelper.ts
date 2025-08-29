import { CURRENT_USER_QUERY } from 'graphql/auth/current-user.query';
import { USER_PERMISSIONS } from 'graphql/user/get-user-permission.query';
import client from 'Lib/Api/apollo-client';
import { appStore } from 'Lib/appStore';
import { errorHandler } from 'Lib/errorHandler';
import { store } from 'Lib/Store/Store';
import { userSliceActions } from 'Lib/Store/User/User.Slice';
import { setCurrentWorkSpace, setWorkspacesList } from 'Lib/Store/Workspace/workspace.slice';

export async function getPrivilges() {
  try {
    const response = await client.query({ query: USER_PERMISSIONS });
    store.dispatch(userSliceActions.setUserprivilegesList(response.data.getUserPermission.privilege));
    store.dispatch(userSliceActions.setRoles(response.data.getUserPermission.roles));
  } catch (error) {
    errorHandler({ error, showToast: true });
  }
}

export async function getCurentUserLogin() {
  try {
    const response = await client.query({ query: CURRENT_USER_QUERY });

    const localStore = appStore.get();
    localStore.listWorkspaceFetched = true;
    appStore.set(localStore);

    store.dispatch(userSliceActions.setUser(response.data.currentUser));
    store.dispatch(setWorkspacesList(response.data.currentUser.workspace));

    //set workspace only if, the selectedWorkspace isn't there but CURRENT_USER_QUERY returns a list of workspace
    if (!localStore.selectedWorkSpace && response.data.currentUser.workspace.length)
      store.dispatch(setCurrentWorkSpace(response.data.currentUser.workspace[0]));

    //get privileges only if workspace is available as it requires currentWorkspaceId in header
    if (response.data.currentUser.workspace.length) await getPrivilges();

    return response.data;
  } catch (error) {
    errorHandler({ error, showToast: true });
  }
}
