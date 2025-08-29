import { dashboardRoutes } from 'Lib/Routes/DashboardRoutes';
import { DefaultRoute } from 'Lib/Routes/DefaultRoute.Interface';

export interface PostManagementRoute {
  path: string;
  postManagementList: DefaultRoute;
  editPost: DefaultRoute;
  addPost: DefaultRoute;
  viewPost: DefaultRoute;
}

const postManagementPath = `${dashboardRoutes.path}/post-management`;

export const postManagementRoute: PostManagementRoute = {
  path: postManagementPath,

  postManagementList: {
    path: `${postManagementPath}/list`,
    fullPath: `${postManagementPath}/list`,
  },

  editPost: {
    path: `${postManagementPath}/add-edit-post/:id`,
    fullPath: (postId: string) =>
      `${postManagementPath}/add-edit-post/${postId}`,
  },

  addPost: {
    path: `${postManagementPath}/add-edit-post`,
    fullPath: `${postManagementPath}/add-edit-post`,
  },

  viewPost: {
    path: `${postManagementPath}/view-post/:id`,
    fullPath: (postId: string) => `${postManagementPath}/view-post/${postId}`,
  },
};
