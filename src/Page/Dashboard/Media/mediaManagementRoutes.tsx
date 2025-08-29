import { Route } from 'react-router-dom';
import { mediaManagementRoute } from './media-management-route';
import React from 'react';
import { PermissionGuard } from 'Lib/Guards/RolePermission/PermissionGuard';
import { PrivilegeGroup, PrivilegeName } from 'gql/graphql';
const MediaFileList = React.lazy(() => import('../Media/MediaList/MediaFileList'));
const MediaFolderList = React.lazy(() => import('../Media/MediaList/MediaFolderList'));
const ViewFolder = React.lazy(() => import('../Media/ViewFolder/ViewFolder'));

export const MediaManagemenRoutes = [
  <Route key='MediaRoutes'>
    <Route
      element={
        <PermissionGuard
          requiredPermissions={[PrivilegeName.Read]}
          group={PrivilegeGroup.Media}
        />
      }>
      <Route
        path={mediaManagementRoute.mediaFileManagementList.path}
        element={<MediaFileList />}
      />
      <Route
        path={mediaManagementRoute.mediaFolderManagementList.path}
        element={<MediaFolderList />}
      />
      <Route
        path={mediaManagementRoute.viewFolder.path}
        element={<ViewFolder />}
        />
    </Route>
  </Route>,
];
