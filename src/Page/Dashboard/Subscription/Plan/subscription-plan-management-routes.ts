import { dashboardRoutes } from 'Lib/Routes/DashboardRoutes';
import { DefaultRoute } from 'Lib/Routes/DefaultRoute.Interface';

export interface SubscriptionPlanManagementRoute {
  path: string;
  subscriptionPlanList: DefaultRoute;
  addSubscriptionPlan: DefaultRoute;
}

const subscriptionPlanManagementPath = `${dashboardRoutes.path}/subscription-management/plan`;

export const subscriptionPlanManagementRoute: SubscriptionPlanManagementRoute = {
  path: subscriptionPlanManagementPath,

  subscriptionPlanList: {
    path: `${subscriptionPlanManagementPath}/list`,
    fullPath: `${subscriptionPlanManagementPath}/list`,
  },

  addSubscriptionPlan: {
    path: `${subscriptionPlanManagementPath}/add-subscription`,
    fullPath: `${subscriptionPlanManagementPath}/add-subscription`,
  },
};
