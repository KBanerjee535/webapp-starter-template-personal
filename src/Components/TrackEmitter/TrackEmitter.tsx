import appEmitter, { AppEmitTypes } from 'Lib/event-emitter';
import routes from 'Lib/Routes/Routes';
import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

export default function TrackEmitter() {
  const navigate = useNavigate();

  useEffect(() => {
    // Track user actions here

    // UNAUTHENTICATED
    appEmitter.on(AppEmitTypes.UNAUTHENTICATED, () => {
      console.log('UNAUTHENTICATED emission detected');
      navigate(routes.login.path);
    });

    // UNAUTHORIZED
    appEmitter.on(AppEmitTypes.UNAUTHORIZED, () => {
      console.log('UNAUTHORIZED emission detected');
      alert('You are accessing unauthorized API');
    });

    // SESSION_EXPIRED
    appEmitter.on(AppEmitTypes.SESSION_EXPIRED, () => {
      console.log('SESSION_EXPIRED emission detected');
      alert('Your Session has expired');
      navigate(routes.login.path);
    });

    // Workspace Management force create new workspace if no workspace available
    appEmitter.on(AppEmitTypes.NO_WORKSPACE_AVAILABLE, () => {
      navigate(routes.createWorkspace.path);
    });
  }, []);

  return <div></div>;
}
