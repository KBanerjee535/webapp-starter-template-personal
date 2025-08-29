import { useMutation } from '@apollo/client';
import { Button, ComboboxLikeRenderOptionInput, ComboboxStringItem, Modal, Select } from '@mantine/core';
import { useDebouncedValue } from '@mantine/hooks';
import { ASSIGN_ROLE } from 'graphql/roles/assign-role.mutation';
import { GET_USERS_FOR_ASSIGN } from 'graphql/user/get-users-for-assign.query';
import { errorHandler } from 'Lib/errorHandler';
import { successMessageToast } from 'Lib/toastMessages';
import React, { useEffect, useState } from 'react';
import { CgSearch } from 'react-icons/cg';

export const AssignUserModal = ({
  opened,
  close,
  roleId,
  refetch,
}: {
  opened: boolean;
  close: () => void;
  roleId: string;
  refetch: () => void;
}) => {
  const [userSearch, setUserSearch] = useState<string>('');
  const [debouncedUserSearch] = useDebouncedValue(userSearch, 500);
  const [userDetails, setUserDetails] = useState<Record<string, { email: string; userId: string }>>({});

  const renderAutocompleteOption = ({ option }: ComboboxLikeRenderOptionInput<ComboboxStringItem>): React.ReactNode => {
    return (
      <div>
        <div className=' text-sm text-gray-800 font-medium'>{option.value}</div>
        <div className='text-xs text-gray-400 '>{userDetails[option.value].email}</div>
      </div>
    );
  };

  const [getUsersForAssign] = useMutation(GET_USERS_FOR_ASSIGN, {
    onCompleted: (data) => {
      setUserDetails(
        data.getUsersForAssign.users.reduce((acc, user) => {
          const name = user.name ?? `Unknown-${user.id}`;
          acc[name] = {
            email: user.email,
            userId: user.id,
          };
          return acc;
        }, {} as Record<string, { email: string; userId: string }>)
      );
    },
    onError: (error) => errorHandler({ error, showToast: true }),
  });

  const [assignRoleAction, { loading: assigningRole }] = useMutation(ASSIGN_ROLE, {
    onCompleted: () => {
      successMessageToast('Role Assigned Successfully.');
      setUserSearch('');
      refetch();
      close();
    },
    onError: (error) => errorHandler({ error, showToast: true }),
  });

  useEffect(() => {
    opened &&
      getUsersForAssign({
        variables: { assignRoleUserInput: { roleId, search: debouncedUserSearch } },
      });
  }, [opened]);

  return (
    <Modal
      size='lg'
      opened={opened}
      onClose={close}
      title='Assign New User'>
      <div className=' my-2 md:p-4 flex justify-between items-end gap-2'>
        <Select
          className=' w-3/4'
          label='Select User'
          searchable
          clearable
          onSearchChange={(value) => setUserSearch(value)}
          data={Object.keys(userDetails)}
          renderOption={renderAutocompleteOption}
          nothingFoundMessage='No user found...'
          placeholder='Pick or search user by name'
          leftSection={<CgSearch />}
        />
        <Button
          loading={assigningRole}
          loaderProps={{ type: 'dots' }}
          disabled={!(userSearch && userDetails.hasOwnProperty(userSearch))}
          onClick={() => {
            assignRoleAction({
              variables: {
                assignRoleInput: {
                  roleId,
                  userId: userDetails[userSearch].userId,
                },
              },
            });
          }}>
          Assign User
        </Button>
      </div>
    </Modal>
  );
};
