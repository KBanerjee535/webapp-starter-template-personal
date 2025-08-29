import React from 'react';
import { Route } from 'react-router-dom';
import routes from '../../Lib/Routes/Routes';

const LoginPage = React.lazy(() => import('../../Page/Auth/Login/LoginPage'));
const ForgetPassword = React.lazy(() => import('../../Page/Auth/ForgetPassword/ForgetPassword'));
const PasswordReset = React.lazy(() => import('../../Page/Auth/PasswordReset/PasswordReset'));
const RegisterPage = React.lazy(() => import('../../Page/Auth/Register/RegisterPage'));
const VerifyRegister = React.lazy(() => import('../../Page/Auth/VerifyRegister/VerifyRegister'));
const MembershipVerification = React.lazy(() => import('./VerifyMembership/MembershipVerification'));
const CreateWorkspace = React.lazy(() => import('./CreateWorkspace/CreateWorkspace'));
const LogoutPage = React.lazy(() => import('../../Page/Auth/LogoutPage'));
const UnauthorisedPage = React.lazy(() => import('../../Page/UnauthorisedPage'));

export const AuthRoutes = [
  <Route key='AuthRoutes'>
    <Route
      path={routes.verifyRegister.path}
      element={<VerifyRegister />}
    />
    <Route
      path={routes.login.path}
      element={<LoginPage />}
    />
    <Route
      path={routes.forgetPassword.path}
      element={<ForgetPassword />}
    />
    <Route
      path={routes.passwordReset.path}
      element={<PasswordReset />}
    />
    <Route
      path={routes.register.path}
      element={<RegisterPage />}
    />
    <Route
      path={routes.verifyMembership.path}
      element={<MembershipVerification />}
    />
    <Route
      path={routes.createWorkspace.path}
      element={<CreateWorkspace />}
    />
    <Route
      path={routes.unauthorised.path}
      element={<UnauthorisedPage />}
    />
    <Route
      path={routes.logout.path}
      element={<LogoutPage />}
    />
  </Route>,
];
