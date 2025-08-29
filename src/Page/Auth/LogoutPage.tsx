import client from 'Lib/Api/apollo-client';
import { appStore } from 'Lib/appStore';
import routes from 'Lib/Routes/Routes';
import { userSliceActions } from 'Lib/Store/User/User.Slice';
import { useAppDispatch } from 'Lib/Store/hooks';
import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { mediaFilterLogout } from 'Lib/Store/MediaFilter/MediaFilter.Slice';
import { membershipLogout } from 'Lib/Store/Membership/Membership.slice';
import { postFilterLogout } from 'Lib/Store/PostFilter/PostFilter.Slice';
import { assignedUserFilterLogout } from 'Lib/Store/Role/AssignedUserFilter.slice';
import { roleListFilterLogout } from 'Lib/Store/Role/RoleListFilter.slice';
import { workspaceLogout } from 'Lib/Store/Workspace/workspace.slice';

export default function LogoutPage() {
  const navigate = useNavigate();
  const dispatch = useAppDispatch();

  function clearReduxStates() {
    dispatch(mediaFilterLogout());
    dispatch(membershipLogout());
    dispatch(postFilterLogout());
    dispatch(assignedUserFilterLogout());
    dispatch(roleListFilterLogout());
    dispatch(workspaceLogout());
    dispatch(userSliceActions.userLogout());
  }

  function logOut() {
    client.stop();
    client.resetStore();
    appStore.clear();
    clearReduxStates();
    navigate(routes.login.path);
  }

  useEffect(() => {
    logOut();
  });

  return <div>LogoutPage</div>;
}
