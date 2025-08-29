import React from 'react';
import { Route } from 'react-router-dom';
import useRoutesPaths from 'Lib/Routes/UserRoutesPaths';

const UserSubscriptionPlan = React.lazy(() => import('../User/UserPlan/UserSubscriptionPlan'));

export const UserRoutes = [
  <Route key='UserRoutes'>
    <Route
      path={useRoutesPaths.subscriptionPlan.path}
      element={<UserSubscriptionPlan />}
    />
  </Route>,
];
