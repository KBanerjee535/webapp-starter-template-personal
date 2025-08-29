import { useEffect, useState } from 'react';
import { useLazyQuery, useMutation } from '@apollo/client';
import { Button, ComboboxLikeRenderOptionInput, ComboboxStringItem, Modal, Select } from '@mantine/core';
import { GET_USERS_LIST } from 'graphql/user/get-user.query';
import { CgSearch } from 'react-icons/cg';
import { SEND_INVITATION } from 'graphql/workspace/invitations/send-invitaion.mutation';
import { errorHandler } from 'Lib/errorHandler';
import { successMessageToast } from 'Lib/toastMessages';
import { setSeachMembership } from 'Lib/Store/Membership/Membership.slice';
import { MembershipSendInviteModalType } from '../Types/types';
import { useDebouncedValue } from '@mantine/hooks';

export const MembershipSendInviteModal = ({ opened, close, workspaceId, handleRefetch }: MembershipSendInviteModalType) => {
  const [userSearch, setUserSearch] = useState<string>('');
  const [userDetails, setUserDetails] = useState<Record<string, { email: string; userId: string }>>({});
  const [debouncedUserSearch] = useDebouncedValue(userSearch, 500);

  const [userListAction] = useLazyQuery(GET_USERS_LIST, {
    onCompleted: (data) => {
      setUserDetails(
        data.getUsers.reduce((acc, user) => {
          const name = user.name ?? `Unknown-${user.id}`;
          acc[name] = {
            email: user.email,
            userId: user.id,
          };
          return acc;
        }, {} as Record<string, { email: string; userId: string }>)
      );
    },
    onError: (error) => {
      errorHandler({ error, showToast: true });
    },
  });

  const [sendInviation, { loading: sednInviteLoading }] = useMutation(SEND_INVITATION, {
    onCompleted: () => {
      successMessageToast('Invitation has been successfully sent.');
      close();
      setSeachMembership('');
      handleRefetch();
    },
    onError: (error) => {
      errorHandler({ error, showToast: true });
    },
  });

  const renderAutocompleteOption = ({ option }: ComboboxLikeRenderOptionInput<ComboboxStringItem>): React.ReactNode => {
    return (
      <div>
        <div className=' text-sm text-gray-800 font-medium'>{option.value}</div>
        <div className='text-xs text-gray-400 '>{userDetails[option.value].email}</div>
      </div>
    );
  };

  useEffect(() => {
    opened &&
      userListAction({
        variables: {
          getUsersInput: {
            search: debouncedUserSearch,
          },
        },
      });
  }, [opened]);

  return (
    <Modal
      size={'lg'}
      opened={opened}
      onClose={() => {
        close();
        setUserSearch('');
      }}
      title='Send Membership Inviations'>
      <div className=' my-2 flex justify-between items-end gap-2'>
        <Select
          data-testid='select-user'
          className=' w-3/4'
          label='Select User'
          searchable
          clearable
          onSearchChange={(value) => setUserSearch(value)}
          data={Object.keys(userDetails)}
          renderOption={renderAutocompleteOption}
          nothingFoundMessage='No user found...'
          placeholder='Pick or search by name'
          leftSection={<CgSearch />}
        />
        <Button
          data-testid='send-invitation'
          loading={sednInviteLoading}
          loaderProps={{ type: 'dots' }}
          disabled={!(userSearch && userDetails.hasOwnProperty(userSearch))}
          onClick={() => {
            sendInviation({
              variables: {
                sendInvitationInput: {
                  userId: userDetails[userSearch].userId,
                  workspaceId,
                },
              },
            });
          }}>
          Send Invitaion
        </Button>
      </div>
    </Modal>
  );
};
