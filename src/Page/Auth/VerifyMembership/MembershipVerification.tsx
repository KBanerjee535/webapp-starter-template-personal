import { useEffect, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import './membershsip-verify.scoped.scss';
import { Button } from '@mantine/core';
import { useMutation } from '@apollo/client';
import { VERIFY_INVITATION } from 'graphql/workspace/invitations/verify-invitation.mutation';
import { errorHandler } from 'Lib/errorHandler';
import { appStore } from 'Lib/appStore';
import routes from 'Lib/Routes/Routes';
import { workspaceManagementRoute } from 'Page/Dashboard/Workspace/workspace-management-routes';
import { getCurentUserLogin } from '../Login/currentUserHelper';

function MembershipVerification() {
  const navigate = useNavigate();
  const location = useLocation();
  const [userToken, setUserToken] = useState('');
  const [verificationSuccessful, setVerificationSuccessful] = useState<boolean>(false);
  const [verifyInviteAction, { loading: verifyInviteLoading }] = useMutation(VERIFY_INVITATION, {
    onCompleted: async (data) => {
      data.acceptInvitation && setVerificationSuccessful(true);
    },
    onError: (error) => {
      console.log(error);
      errorHandler({ error, showToast: true });
    },
  });

  const handleVerifyInvite = (accept: boolean) => {
    !accept
      ? navigate(routes.dashboard.dashboard.path)
      : verifyInviteAction({
          variables: {
            acceptInvitationInput: {
              token: userToken,
              accept,
            },
          },
        });
  };

  useEffect(() => {
    const store = appStore.get();
    const sessionStore = appStore.getSession();

    if (store.loginResponse) {
      setUserToken(location.search.slice(location.search.lastIndexOf('=') + 1));
    } else {
      sessionStore.sessionUrl = location.pathname.concat(location.search);
      appStore.setSesssion(sessionStore);
      navigate(routes.login.path);
    }
  }, [location]);

  return (
    <div className='modal-overlay'>
      <div className='modal-container'>
        <div className='modal-content'>
          <div>
            <h2 className='text-gray-700 m-0 p-0 '>
              {verificationSuccessful ? 'Invitation Accepted !' : 'You Have An Invite !'}
            </h2>
            <p className=' text-sm text-gray-600 font-medium mb-8 leading-tight'>
              {verificationSuccessful
                ? ` Invitaion verified. To proceed, Click below to view list of
                workspaces.`
                : ` To proceed, please verify the invitaion. It is an essential step
                to access workspaces.`}
            </p>
          </div>
          {verificationSuccessful ? (
            <Button
              fullWidth
              color='green'
              variant='outline'
              onClick={async () => {
                await getCurentUserLogin();
                navigate(workspaceManagementRoute.worksapceManagementList.fullPath);
              }}>
              View Workspaces
            </Button>
          ) : (
            <div className=' flex justify-center items-center gap-2 w-full'>
              <Button
                fullWidth
                color='red'
                onClick={() => handleVerifyInvite(false)}
                variant='outline'>
                Maybe Later
              </Button>
              <Button
                fullWidth
                onClick={() => handleVerifyInvite(true)}
                loading={verifyInviteLoading}
                loaderProps={{ type: 'dots' }}
                color='green'>
                Accept
              </Button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default MembershipVerification;
