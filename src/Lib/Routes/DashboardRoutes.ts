import { DefaultRoute } from './DefaultRoute.Interface';

export interface DashBoardRoutes {
  path: string;
  me: DefaultRoute;
  settings: DefaultRoute;
  dashboard: DefaultRoute;
}

const dashboardPath = '/dashboard';

export const dashboardRoutes: DashBoardRoutes = {
  path: dashboardPath,
  me: {
    path: `${dashboardPath}/me`,
    fullPath: `${dashboardPath}/me`,
  },
  settings: {
    path: `${dashboardPath}/settings`,
    fullPath: `${dashboardPath}/settings`,
  },
  dashboard: {
    path: `${dashboardPath}/index`,
    fullPath: `${dashboardPath}/index`,
  },
};
