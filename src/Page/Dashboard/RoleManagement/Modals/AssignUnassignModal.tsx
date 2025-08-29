import { useEffect, useState } from 'react';
import { useMutation } from '@apollo/client';
import { Button, ComboboxLikeRenderOptionInput, ComboboxStringItem, Modal, Select } from '@mantine/core';
import { CgSearch } from 'react-icons/cg';
import { errorHandler } from 'Lib/errorHandler';
import { useDebouncedValue } from '@mantine/hooks';
import { Tabs } from '@mantine/core';
import { successMessageToast } from 'Lib/toastMessages';
import { MdOutlineManageAccounts } from 'react-icons/md';
import { ASSIGN_ROLE } from 'graphql/roles/assign-role.mutation';
import { UNASSIGN_ROLE } from 'graphql/roles/unassign-role.mutation';
import { GET_ASSIGNED_USER_LIST } from 'graphql/roles/assigned-user-list';
import { GET_USERS_FOR_ASSIGN } from 'graphql/user/get-users-for-assign.query';

type AssignUnassignType = {
  opened: boolean;
  close: () => void;
  roleId: string;
};

export const AssignUnassignModal = ({ opened, close, roleId }: AssignUnassignType) => {
  const [userSearch, setUserSearch] = useState<string>('');
  const [unassigeduserSearch, setUnassigeduserSearch] = useState<string>('');
  const [userDetails, setUserDetails] = useState<Record<string, { email: string; userId: string }>>({});
  const [debouncedUserSearch] = useDebouncedValue(userSearch, 500);
  const [debouncedUnassignedUserSearch] = useDebouncedValue(unassigeduserSearch, 300);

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
      close();
    },
    onError: (error) => errorHandler({ error, showToast: true }),
  });

  const [unAssignRoleAction, { loading: unassigningRole }] = useMutation(UNASSIGN_ROLE, {
    onCompleted: () => {
      successMessageToast('Role Unssigned Successfully.');
      setUnassigeduserSearch('');
      close();
    },
    onError: (error) => errorHandler({ error, showToast: true }),
  });

  const [assignedUserList] = useMutation(GET_ASSIGNED_USER_LIST, {
    onCompleted(data) {
      console.log(data);
      setUserDetails(
        data.getAssignUsers.users.reduce((acc, user) => {
          const name = user.name ?? `Unknown-${user.id}`;
          acc[name] = {
            email: user.email,
            userId: user.id,
          };
          return acc;
        }, {} as Record<string, { email: string; userId: string }>)
      );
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
      getUsersForAssign({
        variables: { assignRoleUserInput: { roleId, search: debouncedUserSearch } },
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
      title='Assign/ Unassign Role'>
      <Tabs
        defaultValue='assign'
        className=' mx-auto my-4'>
        <Tabs.List justify='center'>
          <Tabs.Tab
            data-testid='assign-tab'
            onClick={() =>
              getUsersForAssign({
                variables: { assignRoleUserInput: { roleId, search: debouncedUserSearch } },
              })
            }
            leftSection={<MdOutlineManageAccounts size={18} />}
            value='assign'
            className=' font-bold'>
            Assign
          </Tabs.Tab>
          <Tabs.Tab
            data-testid='unassign-tab'
            onClick={() =>
              assignedUserList({
                variables: { assignRoleUserInput: { search: debouncedUnassignedUserSearch, roleId } },
              })
            }
            leftSection={<MdOutlineManageAccounts size={18} />}
            value='unassign'
            className=' font-bold'>
            Unassign
          </Tabs.Tab>
        </Tabs.List>

        <Tabs.Panel value='assign'>
          <div className=' my-2 md:p-4 flex justify-between items-end gap-2'>
            <Select
              data-testid='assign-user-select'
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
              data-testid='assign-user-button'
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
        </Tabs.Panel>

        <Tabs.Panel value='unassign'>
          <div className=' my-2 md:p-4 flex justify-between items-end gap-2'>
            <Select
               data-testid='unassign-user-select'
              className=' w-3/4'
              label='Select User'
              searchable
              clearable
              onSearchChange={(value) => setUnassigeduserSearch(value)}
              data={Object.keys(userDetails)}
              renderOption={renderAutocompleteOption}
              nothingFoundMessage='No user found...'
              placeholder='Pick or search user by name'
              leftSection={<CgSearch />}
            />
            <Button
              data-testid='unassign-user-button'
              loading={unassigningRole}
              loaderProps={{ type: 'dots' }}
              disabled={!(unassigeduserSearch && userDetails.hasOwnProperty(unassigeduserSearch))}
              onClick={() => {
                unAssignRoleAction({
                  variables: {
                    unAssignRoleInput: {
                      roleId,
                      userId: userDetails[unassigeduserSearch].userId,
                    },
                  },
                });
              }}>
              Unssign User
            </Button>
          </div>
        </Tabs.Panel>
      </Tabs>
    </Modal>
  );
};
