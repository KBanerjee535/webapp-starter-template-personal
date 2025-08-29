import React from 'react';
import { Route } from 'react-router-dom';
import { PermissionGuard } from 'Lib/Guards/RolePermission/PermissionGuard';
import { PrivilegeGroup, PrivilegeName } from 'gql/graphql';
import { subscriptionPlanInfoManagementRoute } from './subscription-plan-info-management-routes';

const SubscriptionPlanInfoList = React.lazy(() => import('./SubscriptionPlanInfoList/SubscriptionPlanInfoList'));

export const SubscriptionInfoManagementRoutes = [
  <Route key='AuthRoutes'>
    <Route
      element={
        <PermissionGuard
          requiredPermissions={[PrivilegeName.Read]}
          group={PrivilegeGroup.Subscription}
        />
      }>
      <Route
        path={subscriptionPlanInfoManagementRoute.subscriptionPlanInfoList.path}
        element={<SubscriptionPlanInfoList />}
      />
    </Route>
  </Route>,
];
