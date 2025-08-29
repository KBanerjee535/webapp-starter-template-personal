import React from 'react';
import { Route } from 'react-router-dom';
import { PermissionGuard } from 'Lib/Guards/RolePermission/PermissionGuard';
import { PrivilegeGroup, PrivilegeName } from 'gql/graphql';
import { subscriptionPlanManagementRoute } from './subscription-plan-management-routes';

const SubscriptionPlanList = React.lazy(() => import('./SubscriptionPlanList/SubscriptionPlanList'));
const AddEditSubscriptionPlan = React.lazy(() => import('./AddEditSubscriptionPlan/AddEditSubscriptionPlan'));

export const SubscriptionManagementRoutes = [
  <Route key='AuthRoutes'>
    <Route
      element={
        <PermissionGuard
          requiredPermissions={[PrivilegeName.Create]}
          group={PrivilegeGroup.Subscription}
        />
      }>
      <Route
        path={subscriptionPlanManagementRoute.subscriptionPlanList.path}
        element={<SubscriptionPlanList />}
      />
    </Route>

    <Route
      element={
        <PermissionGuard
          requiredPermissions={[PrivilegeName.Create]}
          group={PrivilegeGroup.Subscription}
        />
      }>
      <Route
        path={subscriptionPlanManagementRoute.addSubscriptionPlan.path}
        element={<AddEditSubscriptionPlan />}
      />
    </Route>
  </Route>,
];
