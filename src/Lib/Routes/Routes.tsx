import { dashboardRoutes } from './DashboardRoutes';

export const routes = {
  home: {
    path: '/',
  },
  login: {
    path: '/login',
  },
  logout: {
    path: '/logout',
  },
  forgetPassword: {
    path: '/forget-password',
  },
  passwordReset: {
    path: '/password-reset',
  },
  register: {
    path: '/register',
  },
  verifyRegister: {
    path: '/verify-email',
  },
  createWorkspace: {
    path: '/onboarding/create-workspace',
  },
  app: {
    path: '/app',
  },
  verifyMembership: {
    path: '/membership-verify',
  },
  unauthorised: {
    path: '/unauthorised',
  },
  dashboard: dashboardRoutes,
};

export default routes;
