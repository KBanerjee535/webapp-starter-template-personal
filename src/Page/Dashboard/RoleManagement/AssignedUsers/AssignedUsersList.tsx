import { Button } from '@mantine/core';
import { useEffect, useState } from 'react';
import { RootState } from 'Lib/Store/Store';
import { useMutation } from '@apollo/client';
import { GridColDef } from '@mui/x-data-grid';
import { useLocation } from 'react-router-dom';
import { errorHandler } from 'Lib/errorHandler';
import { successMessageToast } from 'Lib/toastMessages';
import UnassignUserModal from '../Modals/UnassignUserModal';
import { setSearch } from 'Lib/Store/Role/AssignedUserFilter.slice';
import useCustomPagination from 'Lib/hooks/useCustomPagination';
import { useAppDispatch, useAppSelector } from 'Lib/Store/hooks';
import { useDebouncedValue, useDisclosure } from '@mantine/hooks';
import { UNASSIGN_ROLE } from 'graphql/roles/unassign-role.mutation';
import TableComponent from 'Components/TableComponent/TableComponent';
import SearchComponent from 'Components/SearchComponent/SearchComponent';
import { GET_ASSIGNED_USER_LIST } from 'graphql/roles/assigned-user-list';
import { AssignUserModal } from '../Modals/AssignUserModal';

export const AssignedUsersList = () => {
  const dispatch = useAppDispatch();
  const location = useLocation();
  const [userId, setUserId] = useState<string>('');
  const [roleId] = useState<string>(location.pathname.slice(location.pathname.lastIndexOf('/') + 1));
  const { search, orderBy } = useAppSelector((state: RootState) => state.assignedUsersList);
  const [opened, { open, close }] = useDisclosure();
  const [openedAssignedList, { open: openModal, close: closeModal }] = useDisclosure();
  const { updatePageParams, limit, page } = useCustomPagination();
  const [debouncedNameSearch] = useDebouncedValue(search, 500);

  const columns: GridColDef[] = [
    {
      field: 'name',
      headerName: 'Name',
      minWidth: undefined,
      flex: 2,
      resizable: false,
      filterable: false,
      sortable: false,
      disableColumnMenu: true,
    },
    {
      field: 'email',
      headerName: 'Email',
      minWidth: undefined,
      flex: 2,
      resizable: false,
      filterable: false,
      sortable: false,
      disableColumnMenu: true,
    },
    {
      field: 'action',
      headerName: 'Action',
      minWidth: undefined,
      resizable: false,
      filterable: false,
      flex: 1,
      sortable: false,
      disableColumnMenu: true,
      renderCell: (params) => (
        <Button
          onClick={() => {
            setUserId(params.row.id);
            open();
          }}
          variant='outline'
          size=' md'
          className=' text-xs px-2 py-1'>
          Unassign
        </Button>
      ),
    },
  ];

  const [assignedUserList, { data: userListData, loading }] = useMutation(GET_ASSIGNED_USER_LIST, {
    onError: (error) => errorHandler({ error, showToast: true }),
  });

  const [unAssignRoleAction, { loading: unassigningRole }] = useMutation(UNASSIGN_ROLE, {
    onCompleted: () => {successMessageToast('Role Unssigned Successfully.'); refetchData()},
    onError: (error) => errorHandler({ error, showToast: true }),
  });

  const refetchData = () => {
    assignedUserList({
      variables: {
        assignRoleUserInput: { orderBy, page, pageSize: null, roleId, search: debouncedNameSearch },
      },
    });
  };

  useEffect(() => {
    assignedUserList({
      variables: {
        assignRoleUserInput: { orderBy, page, pageSize: null, roleId, search: debouncedNameSearch },
      },
    });
  }, [debouncedNameSearch, useMutation]);

  return (
    <div>
      <div className=' flex justify-between items-center'>
        <h2>Assigned User List</h2>
        <Button onClick={() => openModal()}>Assign New Users</Button>
      </div>
      <div className='my-4 '>
        <SearchComponent
          placeholder='Search Name'
          onChange={(value) => {
            dispatch(setSearch(value));
            updatePageParams(1);
          }}
          value={search}
        />
      </div>
      <TableComponent
        columns={columns}
        rows={userListData?.getAssignUsers.users ?? []}
        rowCount={userListData?.getAssignUsers.pagination.totalRows ?? 0}
        page={userListData?.getAssignUsers.pagination.currentPage ?? 0}
        limit={limit}
        maxPage={userListData?.getAssignUsers.pagination.totalPage}
        updatePageParams={updatePageParams}
        loading={loading}
        onRowClick={(params, event) => {
          event?.preventDefault();
          event?.stopPropagation();
        }}
        sx={{
          '.MuiDataGrid-cell': {
            cursor: 'normal',
          },
        }}
      />
      <UnassignUserModal
        opened={opened}
        close={close}
        loading={unassigningRole}
        onDelete={() => {
          unAssignRoleAction({
            variables: {
              unAssignRoleInput: {
                roleId,
                userId,
              },
            },
          });
          close();
          refetchData();
        }}
      />
      <AssignUserModal
        opened={openedAssignedList}
        close={closeModal}
        roleId={roleId}
        refetch={() => refetchData()}
      />
    </div>
  );
};

export default AssignedUsersList;
