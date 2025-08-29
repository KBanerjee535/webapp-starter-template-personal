import React from 'react';
import { Route } from 'react-router-dom';
import { roleManagementRoute } from './role-management-route';
import { PermissionGuard } from 'Lib/Guards/RolePermission/PermissionGuard';
import { PrivilegeGroup, PrivilegeName } from 'gql/graphql';

const RoleManagement = React.lazy(() => import('./RoleList /RoleList'));
const RoleForm = React.lazy(() => import('./RoleForm/RoleForm'));
const AssignedUsersList = React.lazy(() => import('./AssignedUsers/AssignedUsersList'));

export const RoleManagementRoutes = [
  <Route key='AuthRoutes'>
    <Route
      element={
        <PermissionGuard
          requiredPermissions={[PrivilegeName.Read]}
          group={PrivilegeGroup.Role}
        />
      }>
      <Route
        path={roleManagementRoute.roleManagementList.path}
        element={<RoleManagement />}
      />
    </Route>

    <Route
      element={
        <PermissionGuard
          requiredPermissions={[PrivilegeName.Create]}
          group={PrivilegeGroup.Role}
        />
      }>
      <Route
        path={roleManagementRoute.addRole.path}
        element={<RoleForm />}
      />
    </Route>

    <Route
      element={
        <PermissionGuard
          requiredPermissions={[PrivilegeName.Update]}
          group={PrivilegeGroup.Role}
        />
      }>
      <Route
        path={roleManagementRoute.editRole.path}
        element={<RoleForm />}
      />
    </Route>

    <Route
      element={
        <PermissionGuard
          requiredPermissions={[PrivilegeName.Read, PrivilegeName.Update]}
          group={PrivilegeGroup.User}
        />
      }>
      <Route
        path={roleManagementRoute.assignedUsers.path}
        element={<AssignedUsersList />}
      />
    </Route>
  </Route>,
];
