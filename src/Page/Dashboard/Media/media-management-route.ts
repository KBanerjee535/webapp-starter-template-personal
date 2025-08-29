import { dashboardRoutes } from 'Lib/Routes/DashboardRoutes';
import { DefaultRoute } from 'Lib/Routes/DefaultRoute.Interface';

export interface MediaManagementRoute {
  path: string;
  mediaManagementList: DefaultRoute;
  mediaFileManagementList: DefaultRoute;
  mediaFolderManagementList: DefaultRoute;
  viewFolder: DefaultRoute;
}

const mediaManagementPath = `${dashboardRoutes.path}/image-media`;

export const mediaManagementRoute: MediaManagementRoute = {
  path: mediaManagementPath,

  mediaManagementList: {
    path: `${mediaManagementPath}/list`,
    fullPath: `${mediaManagementPath}/list`,
  },

  mediaFileManagementList: {
    path: `${mediaManagementPath}/file-list`,
    fullPath: `${mediaManagementPath}/file-list`,
  },

  mediaFolderManagementList: {
    path: `${mediaManagementPath}/folder-list`,
    fullPath: `${mediaManagementPath}/folder-list`,
  },

  viewFolder: {
    path: `${mediaManagementPath}/folder-list/:id`,
    fullPath: (folderId: string) => `${mediaManagementPath}/folder-list/${folderId}`,
  }
};
