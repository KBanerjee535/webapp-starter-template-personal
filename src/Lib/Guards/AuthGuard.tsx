import routes from '../Routes/Routes';
import { useAppSelector } from '../Store/hooks';
import { Navigate, Outlet } from 'react-router-dom';

export function AuthGuard() {
  const user = useAppSelector((state) => state.user.currentUser);

  if (user) {
    return <Outlet />;
  } else {
    return <Navigate to={routes.login.path} />;
  }
}
