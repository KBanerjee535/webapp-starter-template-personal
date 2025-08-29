import { dashboardRoutes } from 'Lib/Routes/DashboardRoutes';
import { DefaultRoute } from 'Lib/Routes/DefaultRoute.Interface';

export interface SubscriptionPlanInfoManagementRoute {
  path: string;
  subscriptionPlanInfoList: DefaultRoute;
}

const subscriptionPlanInfoManagementPath = `${dashboardRoutes.path}/subscription-management/plan-info`;

export const subscriptionPlanInfoManagementRoute: SubscriptionPlanInfoManagementRoute = {
  path: subscriptionPlanInfoManagementPath,

  subscriptionPlanInfoList: {
    path: `${subscriptionPlanInfoManagementPath}/:id`,
    fullPath: (id: string) => `${subscriptionPlanInfoManagementPath}/${id}`,
  },
};
