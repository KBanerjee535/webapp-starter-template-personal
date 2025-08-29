import React from 'react';
import { Route } from 'react-router-dom';
import { postManagementRoute } from './posts-management-route';
import { PermissionGuard } from 'Lib/Guards/RolePermission/PermissionGuard';
import { PrivilegeGroup, PrivilegeName } from 'gql/graphql';

const PostsList = React.lazy(() => import('../Posts/PostsList/PostsList'));
const PostDetails = React.lazy(() => import('../Posts/PostDetails/PostDetails'));
const AddEditPost = React.lazy(() => import('../Posts/AddEditPost/AddEditPost'));

export const PostManagementRoutes = [
  <Route key='PostRoutes'>
    <Route
      element={
        <PermissionGuard
          requiredPermissions={[PrivilegeName.Read]}
          group={PrivilegeGroup.Post}
        />
      }>
      <Route
        path={postManagementRoute.postManagementList.path}
        element={<PostsList />}
      />
    </Route>

    <Route
      element={
        <PermissionGuard
          requiredPermissions={[PrivilegeName.Update]}
          group={PrivilegeGroup.Post}
        />
      }>
      <Route
        path={postManagementRoute.editPost.path}
        element={<AddEditPost />}
      />
    </Route>

    <Route
      element={
        <PermissionGuard
          requiredPermissions={[PrivilegeName.Create]}
          group={PrivilegeGroup.Post}
        />
      }>
      <Route
        path={postManagementRoute.addPost.path}
        element={<AddEditPost />}
      />
    </Route>

    <Route
      element={
        <PermissionGuard
          requiredPermissions={[PrivilegeName.Read]}
          group={PrivilegeGroup.Post}
        />
      }>
      <Route
        path={postManagementRoute.viewPost.path}
        element={<PostDetails />}
      />
    </Route>
  </Route>,
];
