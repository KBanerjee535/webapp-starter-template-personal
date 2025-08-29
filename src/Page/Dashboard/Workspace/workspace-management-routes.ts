import { dashboardRoutes } from 'Lib/Routes/DashboardRoutes';
import { DefaultRoute } from 'Lib/Routes/DefaultRoute.Interface';

export interface WorkspaceManagementRoute {
  path: string;
  worksapceManagementList: DefaultRoute;
  membershipList: DefaultRoute;
}

const workspaceManagementPath = `${dashboardRoutes.path}/workspace-management`;

export const workspaceManagementRoute: WorkspaceManagementRoute = {
  path: workspaceManagementPath,

  worksapceManagementList: {
    path: `${workspaceManagementPath}/list`,
    fullPath: `${workspaceManagementPath}/list`,
  },

  membershipList: {
    path: `${workspaceManagementPath}/membership/:workspaceId`,
    fullPath: (workspaceId: string) =>
      `${workspaceManagementPath}/membership/${workspaceId}`,
  },
};
