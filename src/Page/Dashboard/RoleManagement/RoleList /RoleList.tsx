import { format } from 'date-fns';
import React, { useState } from 'react';
import { IoMdAdd } from 'react-icons/io';
import { RootState } from 'Lib/Store/Store';
import { Badge, Button } from '@mantine/core';
import { RoleSortMenu } from './RoleSortMenu';
import { GridColDef } from '@mui/x-data-grid';
import { useNavigate } from 'react-router-dom';
import { IoFilterSharp } from 'react-icons/io5';
import RoleActionDropDown from './RoleActionMenu';
import RoleFilterDropDown from './RoleFilterMenu';
import { useDebouncedValue } from '@mantine/hooks';
import { useMutation, useQuery } from '@apollo/client';
import DeleteRoleModal from '../Modals/DeleteRoleModal';
import { successMessageToast } from 'Lib/toastMessages';
import { roleManagementRoute } from '../role-management-route';
import useCustomPagination from 'Lib/hooks/useCustomPagination';
import { ROLE_LIST_QUERY } from 'graphql/roles/role-list.query';
import { useAppDispatch, useAppSelector } from 'Lib/Store/hooks';
import { setSearchTitle } from 'Lib/Store/Role/RoleListFilter.slice';
import TableComponent from 'Components/TableComponent/TableComponent';
import SearchComponent from 'Components/SearchComponent/SearchComponent';
import { DELETE_ROLE_MUTATION } from 'graphql/roles/role-delete.mutation';
import { findPermission } from 'Lib/Guards/RolePermission/helpler';
import { PrivilegeGroup, PrivilegeName } from 'gql/graphql';

const RoleList: React.FC = () => {
  const navigate = useNavigate();
  const dispatch = useAppDispatch();

  const { updatePageParams, limit, page } = useCustomPagination();
  const { filterCount, filters, fromStash, orderBy, searchTitle } = useAppSelector((state: RootState) => state.role);
  const filterNullable = filters[0].value !== null;
  const [debouncedSearch] = useDebouncedValue(searchTitle, 300);
  const [selectedRoleId, setSelectedRoleId] = useState<string | null>(null);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState<boolean>(false);
  const [showFilterDropDown, setShowFilterDropdown] = useState<boolean>(false);
  const [showSortDropDown, setShowSortDropDown] = useState<boolean>(false);

  const columns: GridColDef[] = [
    {
      field: 'title',
      headerName: 'Name',
      minWidth: undefined,
      flex: 1,
      resizable: false,
      filterable: false,
      sortable: false,
      disableColumnMenu: true,
    },
    {
      field: 'description',
      headerName: 'Description',
      minWidth: undefined,
      flex: 1,
      resizable: false,
      filterable: false,
      sortable: false,
      disableColumnMenu: true,
    },
    {
      field: 'createdAt',
      headerName: 'Created On',
      minWidth: undefined,
      flex: 1,
      resizable: false,
      filterable: false,
      sortable: false,
      disableColumnMenu: true,
      renderCell: (params) => format(new Date(params.row.createdAt), 'MMMM d, yyyy'),
    },
    {
      field: 'action',
      headerName: 'Action',
      minWidth: undefined,
      resizable: false,
      filterable: false,
      sortable: false,
      disableColumnMenu: true,
      renderCell: (params) => (
        <RoleActionDropDown
          params={params}
          handleEditRole={(roleId: string) => {
            navigate(roleManagementRoute.editRole.fullPath, {
              state: { roleId },
            });
          }}
          handleDeleteRole={(roleId: string) => {
            setSelectedRoleId(roleId);
            setIsDeleteModalOpen(true);
          }}
        />
      ),
    },
  ];

  const { data, loading, refetch } = useQuery(ROLE_LIST_QUERY, {
    variables: {
      roleListInput: {
        orderBy,
        title: debouncedSearch,
        fromStash,
        page,
      },
    },
    onError: (error) => {
      console.error('Error fetching data:', error.message);
    },
  });

  const [deleteRole] = useMutation(DELETE_ROLE_MUTATION, {
    onCompleted: () => {
      setIsDeleteModalOpen(false);
      setSelectedRoleId(null);
      successMessageToast('Role deleted successfully!');
      refetch();
    },
    onError: (error) => {
      console.error('Error deleting role:', error.message);
    },
  });

  return (
    <div>
      <div className='flex justify-between items-center'>
        <h2>Role</h2>

        {findPermission(PrivilegeName.Create, PrivilegeGroup.Role) && (
          <Button
            data-testid='add-new-role'
            className='flex items-center'
            onClick={() => navigate(roleManagementRoute.addRole.fullPath)}>
            <IoMdAdd />
            <span>Add New Role</span>
          </Button>
        )}
      </div>

      <div className='mb-4 flex justify-between'>
        <div className='flex gap-4 relative '>
          <SearchComponent
            placeholder='Search Name'
            onChange={(value) => {
              dispatch(setSearchTitle(value));
              updatePageParams(1);
            }}
            value={searchTitle}
          />
          <Button
            data-testid='filter-role'
            onClick={() => setShowFilterDropdown(true)}
            variant='outline'>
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
          {showFilterDropDown && <RoleFilterDropDown setShowFilterDropdown={(value) => setShowFilterDropdown(value)} />}
          <Button
            data-testid='sort-role'
            onClick={() => setShowSortDropDown(true)}
            variant='outline'>
            Sort By
          </Button>
          {showSortDropDown && <RoleSortMenu setShowSortDropdown={(value) => setShowSortDropDown(value)} />}
        </div>
      </div>

      <TableComponent
        columns={columns}
        rows={data?.roleList.role ?? []}
        rowCount={data?.roleList.pagination.totalRows ?? 0}
        page={data?.roleList.pagination.currentPage ?? 0}
        limit={limit}
        maxPage={data?.roleList.pagination.totalPage}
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

      <DeleteRoleModal
        isOpenModal={isDeleteModalOpen}
        onCancelModal={() => {
          setIsDeleteModalOpen(false);
          setSelectedRoleId(null);
        }}
        roleId={selectedRoleId}
        onDelete={(roleId) => {
          deleteRole({
            variables: { roleDeleteInput: { id: roleId, fromStash } },
          });
        }}
      />
    </div>
  );
};

export default RoleList;
