import { Navigate, Outlet } from 'react-router-dom';
import { useAppSelector } from '../../Store/hooks';
import routes from 'Lib/Routes/Routes';
import { findPermission } from './helpler';

interface PermissionGuardProps {
  requiredPermissions: string[];
  group: string;
}

export function PermissionGuard({ requiredPermissions, group }: PermissionGuardProps) {
  const user = useAppSelector((state) => state.user.currentUser);

  if (!user) return <Navigate to={routes.login.path} />;
  const checkPrivileges = requiredPermissions.every((permit) => findPermission(permit, group));

  if (checkPrivileges) return <Outlet />;
  else return <Navigate to={routes.unauthorised.path} />;
}
