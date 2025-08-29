import React, { Suspense } from 'react';
import { Route, Routes } from 'react-router-dom';
import { AuthGuard } from '../Guards/AuthGuard';
import routes from './Routes';

import { AuthRoutes } from 'Page/Auth/AuthRoutes';
import { RoleManagementRoutes } from 'Page/Dashboard/RoleManagement/roleManagementRoutes';
import { PostManagementRoutes } from 'Page/Dashboard/Posts/postManagementRoutes';
import LoadingOverLay from 'Components/Loading/LoadingOverLay';
import { MediaManagemenRoutes } from 'Page/Dashboard/Media/mediaManagementRoutes';
import { WorkspaceManagementRoutes } from 'Page/Dashboard/Workspace/WorkspaceManagementRoutes';
import { SubscriptionManagementRoutes } from 'Page/Dashboard/Subscription/Plan/SubscriptionPlanManagementRoutes';
import { SubscriptionInfoManagementRoutes } from 'Page/Dashboard/Subscription/PlanInformation/SubscriptionPlanInfoManagementRoutes';
import { UserRoutes } from 'Page/User/UserRoutes';
import { SettingsRoute } from 'Page/Dashboard/Settings/SettingsRoute';

const NotFound = React.lazy(() => import('Page/NotFoundPage'));
const IndexPage = React.lazy(() => import('Page/HomePage'));

const DashboardPage = React.lazy(() => import('Page/Dashboard/DashboardPage'));
const ProfilePage = React.lazy(() => import('Page/Dashboard/Profile/ProfilePage'));
const Dashboard = React.lazy(() => import('Page/Dashboard/Dashboard/Dashboard'));

export default function AppRoutes() {
  return (
    <div>
      <Suspense fallback={<LoadingOverLay />}>
        <Routes>
          {UserRoutes}
          {AuthRoutes}

          <Route
            path={routes.home.path}
            element={<IndexPage />}
          />

          <Route
            path={routes.dashboard.path}
            element={<DashboardPage />}>
            <Route
              path={routes.dashboard.dashboard.path}
              element={<Dashboard />}
            />
            <Route
              path={routes.dashboard.path}
              element={<AuthGuard />}>
              {RoleManagementRoutes}
              {PostManagementRoutes}
              {MediaManagemenRoutes}
              {WorkspaceManagementRoutes}
              {SubscriptionManagementRoutes}
              {SubscriptionInfoManagementRoutes}
              {SettingsRoute}
              <Route
                path={routes.dashboard.me.path}
                element={<ProfilePage />}
              />
            </Route>
            <Route
              path='*'
              element={<NotFound />}
            />
          </Route>

          <Route
            path='*'
            element={<NotFound />}
          />
        </Routes>
      </Suspense>
    </div>
  );
}
