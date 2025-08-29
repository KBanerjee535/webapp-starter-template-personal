import { dashboardRoutes } from 'Lib/Routes/DashboardRoutes';
import { DefaultRoute } from 'Lib/Routes/DefaultRoute.Interface';

export interface RoleManagementRoute {
  path: string;
  roleManagementList: DefaultRoute;
  editRole: DefaultRoute;
  addRole: DefaultRoute;
  assignedUsers: DefaultRoute;
}

const roleManagementPath = `${dashboardRoutes.path}/role-management`;

export const roleManagementRoute: RoleManagementRoute = {
  path: roleManagementPath,

  roleManagementList: {
    path: `${roleManagementPath}/list`,
    fullPath: `${roleManagementPath}/list`,
  },

  addRole: {
    path: `${roleManagementPath}/create-role`,
    fullPath: `${roleManagementPath}/create-role`,
  },

  editRole: {
    path: `${roleManagementPath}/edit-role`,
    fullPath: `${roleManagementPath}/edit-role`,
  },

  assignedUsers: {
    path: `${roleManagementPath}/assigned-users/:roleId`,
    fullPath: (roleId: string) => `${roleManagementPath}/assigned-users/${roleId}`,
  },
};
