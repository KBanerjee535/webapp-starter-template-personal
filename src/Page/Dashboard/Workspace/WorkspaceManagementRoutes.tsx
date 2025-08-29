import React from 'react';
import { Route } from 'react-router-dom';

import { workspaceManagementRoute } from './workspace-management-routes';
const WorkspaceList = React.lazy(() => import('./WorkspaceLists/WorkspaceList'));
const MembershipList = React.lazy(() => import('./Membership/MembershipList'));

import { PermissionGuard } from 'Lib/Guards/RolePermission/PermissionGuard';
import { PrivilegeGroup, PrivilegeName } from 'gql/graphql';

export const WorkspaceManagementRoutes = [
  <Route key='WorkspaceRoutes'>
    <Route
      element={
        <PermissionGuard
          requiredPermissions={[PrivilegeName.Read]}
          group={PrivilegeGroup.Workspace}
        />
      }>
      <Route
        path={workspaceManagementRoute.worksapceManagementList.path}
        element={<WorkspaceList />}
      />
    </Route>

    <Route
      element={
        <PermissionGuard
          requiredPermissions={[PrivilegeName.Read]}
          group={PrivilegeGroup.Membership}
        />
      }>
      <Route
        path={workspaceManagementRoute.membershipList.path}
        element={<MembershipList />}
      />
    </Route>
  </Route>,
];
