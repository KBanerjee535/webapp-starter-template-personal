import React, { useState } from 'react';
import { useQuery } from '@apollo/client';
import { GridColDef } from '@mui/x-data-grid';
import TableComponent from 'Components/TableComponent/TableComponent';
import { GET_LIST_MEMBERSHIP } from 'graphql/workspace/membership/get-list-membership.query';
import { errorHandler } from 'Lib/errorHandler';
import useCustomPagination from 'Lib/hooks/useCustomPagination';
import { useAppDispatch, useAppSelector } from 'Lib/Store/hooks';
import { RootState } from 'Lib/Store/Store';
import { BiCheckboxChecked } from 'react-icons/bi';
import SearchComponent from 'Components/SearchComponent/SearchComponent';
import { setSeachMembership } from 'Lib/Store/Membership/Membership.slice';
import { Badge, Button } from '@mantine/core';
import { IoFilterSharp } from 'react-icons/io5';
import { useLocation } from 'react-router-dom';
import { useDebouncedValue, useDisclosure } from '@mantine/hooks';
import { MembershipSendInviteModal } from '../Modals/MembershipSendInviteModal';
import MembershipFilterDropdown from '../Components/MembershipFilterDropdown';
import MembershipActionMenu from '../Components/MembershipActionMenu';
import { MembershipSortDropdown } from '../Components/MembershipSortDropdown';
import { findPermission } from 'Lib/Guards/RolePermission/helpler';
import { PrivilegeGroup, PrivilegeName } from 'gql/graphql';

export const MembershipList: React.FC<{}> = () => {
  const location = useLocation();
  const dispatch = useAppDispatch();
  const [opened, { open, close }] = useDisclosure(false);

  const [memberList, setMemberList] = useState<
    {
      id: string;
      isAccepted: boolean;
      isOwner: boolean;
      name: string | null | undefined;
      email: string;
    }[]
  >([]);
  const [workspaceId] = useState<string>(location.pathname.slice(location.pathname.lastIndexOf('/') + 1));
  const [showMembershipFilter, setShowMembershipFilter] = useState(false);
  const [showMembershipSortBy, setShowMembershipSortBy] = useState(false);

  const { updatePageParams, limit, page } = useCustomPagination();
  const {
    filters,
    filterCount,
    fromStash,
    orderBy,
    search: name,
    orderByField,
  } = useAppSelector((state: RootState) => state.membership);

  const filterNullable = filters[0].value !== null;
  const [debouncedNameSearch] = useDebouncedValue(name, 500);

  const {
    data: membershipListData,
    loading: fetchingUserList,
    refetch,
  } = useQuery(GET_LIST_MEMBERSHIP, {
    variables: {
      listMembershipsInput: {
        workspaceId: workspaceId ?? location.pathname.slice(location.pathname.lastIndexOf('/') + 1),
        fromStash,
        search: debouncedNameSearch,
        orderBy,
        page,
        orderByField,
      },
    },
    onCompleted: (data) => {
      setMemberList(
        data.listMemberships.memberships.map((user) => {
          return {
            id: user.id,
            isAccepted: user.isAccepted,
            isOwner: user.isOwner,
            name: user.user.name,
            email: user.user.email,
          };
        }),
      );
    },
    onError: (error) => {
      errorHandler({ error, showToast: true });
    },
  });

  const columns: GridColDef[] = [
    {
      field: 'name',
      headerName: 'Name',
      minWidth: undefined,
      flex: 1,
      resizable: false,
      filterable: false,
      sortable: false,
      disableColumnMenu: true,
    },
    {
      field: 'email',
      headerName: 'Email',
      minWidth: undefined,
      flex: 1,
      resizable: false,
      filterable: false,
      sortable: false,
      disableColumnMenu: true,
    },
    {
      field: 'isAccepted',
      headerName: 'Accepted',
      minWidth: undefined,
      flex: 1,
      resizable: false,
      filterable: false,
      sortable: false,
      disableColumnMenu: true,
      renderCell: (params) => params.value === true && <BiCheckboxChecked size={20} />,
    },
    {
      field: 'isOwner',
      headerName: 'Owner',
      minWidth: undefined,
      flex: 1,
      resizable: false,
      filterable: false,
      sortable: false,
      disableColumnMenu: true,
      renderCell: (params) => params.value === true && <BiCheckboxChecked size={20} />,
    },
    {
      field: 'action',
      headerName: fromStash ? 'Action' : 'Action',
      minWidth: undefined,
      resizable: false,
      filterable: false,
      sortable: false,
      disableColumnMenu: true,
      renderCell: (params) => (
        <MembershipActionMenu
          params={params}
          fromStash={fromStash}
          handleRefetch={() => handleRefetch()}
        />
      ),
    },
  ];

  const handleRefetch = () => {
    refetch()
      .then((response) => {
        setMemberList(
          response.data.listMemberships.memberships.map((user) => {
            return {
              id: user.id,
              isAccepted: user.isAccepted,
              isOwner: user.isOwner,
              name: user.user.name,
              email: user.user.email,
            };
          }),
        );
      })
      .catch((error) => {
        console.error('Refetch error', error);
      });
  };

  return (
    <div>
      <div className='flex items-center justify-between'>
        <h2>Workspace Memberships</h2>
        {findPermission(PrivilegeName.Create, PrivilegeGroup.Membership) && (
          <Button
            data-testid='send-invitation'
            onClick={() => {
              open();
            }}>
            Send Invitations
          </Button>
        )}
      </div>
      <div className='my-4 flex justify-between'>
        <div className='flex gap-4 relative'>
          <SearchComponent
            placeholder='Search Name'
            onChange={(value) => {
              dispatch(setSeachMembership(value));
              updatePageParams(1);
            }}
            value={name}
          />

          <Button
            variant='outline'
            onClick={() => {
              setShowMembershipFilter(true);
            }}>
            <IoFilterSharp />
            {filterCount !== 0 && filterNullable && (
              <Badge
                className='ml-2'
                size='xs'
                circle>
                {filterCount}
              </Badge>
            )}
          </Button>
          {showMembershipFilter && <MembershipFilterDropdown setShowFilterDropdown={(value) => setShowMembershipFilter(value)} />}

          <Button
            variant='outline'
            onClick={() => {
              setShowMembershipSortBy(true);
            }}>
            Sort By
          </Button>
          {showMembershipSortBy && <MembershipSortDropdown setShowMembershipSortBy={(value) => setShowMembershipSortBy(value)} />}
        </div>
      </div>
      <TableComponent
        columns={columns}
        rows={memberList ?? []}
        rowCount={membershipListData?.listMemberships.pagination.totalRows ?? 0}
        page={membershipListData?.listMemberships.pagination.currentPage ?? 0}
        limit={limit}
        maxPage={membershipListData?.listMemberships.pagination.totalPage}
        updatePageParams={updatePageParams}
        loading={fetchingUserList}
        onRowClick={(params, event) => {
          event?.preventDefault();
          event?.stopPropagation();
        }}
        sx={{
          '.MuiDataGrid-cell': {
            cursor: 'pointer',
          },
        }}
      />

      <MembershipSendInviteModal
        opened={opened}
        close={close}
        workspaceId={workspaceId}
        handleRefetch={handleRefetch}
      />
    </div>
  );
};
export default MembershipList;
