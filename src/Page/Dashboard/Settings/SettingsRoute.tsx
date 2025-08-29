import { PrivilegeGroup, PrivilegeName } from 'gql/graphql';
import { PermissionGuard } from 'Lib/Guards/RolePermission/PermissionGuard';
import routes from 'Lib/Routes/Routes';
import { Route } from 'react-router-dom';
import SettingsPage from './SettingsPage';

export const SettingsRoute = [
  <Route key='AuthRoutes'>
    <Route
      element={
        <PermissionGuard
          requiredPermissions={[PrivilegeName.Create, PrivilegeName.Update]}
          group={PrivilegeGroup.AppSettings}
        />
      }>
      <Route
        path={routes.dashboard.settings.path}
        element={<SettingsPage />}
      />
    </Route>
  </Route>,
];
