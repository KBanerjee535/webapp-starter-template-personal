import { useQuery } from '@apollo/client';
import { Badge, Button, Checkbox, Menu, Tooltip } from '@mantine/core';
import SearchComponent from 'Components/SearchComponent/SearchComponent';
import { LIST_WORKSPACE } from 'graphql/workspace/list-workspace.query';
import useCustomPagination from 'Lib/hooks/useCustomPagination';
import { useAppDispatch, useAppSelector } from 'Lib/Store/hooks';
import { RootState } from 'Lib/Store/Store';
import { useState } from 'react';
import { IoMdAdd, IoMdSettings } from 'react-icons/io';
import TableComponent from 'Components/TableComponent/TableComponent';
import { format } from 'date-fns';
import { GridColDef, GridRenderCellParams, GridTreeNodeWithRender } from '@mui/x-data-grid';
import { FormControlLabel } from '@mui/material';
import { ColumnKeys } from '../Types/types';
import { IoFilterSharp } from 'react-icons/io5';
import { errorHandler } from 'Lib/errorHandler';
import { useDebouncedValue, useDisclosure } from '@mantine/hooks';
import WorkspaceActionsMenu from '../Components/WorkspaceActionsMenu';
import WorkspaceFilterDropdown from '../Components/WorkspaceFilterDropdown';
import { WorkspaceSortDropdown } from '../Components/WorkspaceSortDropdown';
import { setSearchTitle } from 'Lib/Store/Workspace/workspace.slice';
import WorkspaceAddEditModal from '../Modals/WorkspaceAddEditModal';
import { findPermission } from 'Lib/Guards/RolePermission/helpler';
import { PrivilegeGroup, PrivilegeName } from 'gql/graphql';

export default function WorkspaceList() {
  const dispatch = useAppDispatch();
  const { updatePageParams, limit, page } = useCustomPagination();
  const {
    fromStash,
    orderBy,
    authorId,
    searchTitle: name,
    filters,
    filterCount,
    orderByField,
  } = useAppSelector((state: RootState) => state.workspace.workspaceFilters);

  const filterNullable = filters[0].value !== null;
  const [debouncedFilter] = useDebouncedValue(name, 300);
  const [opened, { open, close }] = useDisclosure(false);
  const [showFilterDropdown, setShowFilterDropdown] = useState(false);
  const [showSortDropdown, setShowSortDropdown] = useState(false);
  const [editableRowValues, setEditableRowValues] = useState<null | GridRenderCellParams<any, any, any, GridTreeNodeWithRender>>(
    null,
  );
  const [visibleColumns, setVisibleColumns] = useState<Record<ColumnKeys, boolean>>({
    name: true,
    createdAt: true,
    updatedAt: true,
    deletedAt: true,
    action: true,
  });

  const { data, loading, refetch } = useQuery(LIST_WORKSPACE, {
    variables: {
      listWorkspaceInput: {
        authorId,
        fromStash,
        name: debouncedFilter,
        orderByField: orderByField,
        orderBy,
        page,
      },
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
      field: 'createdAt',
      headerName: 'Created On',
      minWidth: undefined,
      flex: 1,
      resizable: false,
      filterable: false,
      sortable: false,
      disableColumnMenu: true,
      renderCell: (params) => <p className='p-0 m-0'>{formatDate(params.value)}</p>,
    },
    {
      field: 'updatedAt',
      headerName: 'Updated On',
      minWidth: undefined,
      flex: 1,
      resizable: false,
      filterable: false,
      sortable: false,
      disableColumnMenu: true,
      renderCell: (params) => <p className='p-0 m-0'>{formatDate(params.value)}</p>,
    },
    {
      field: 'deletedAt',
      headerName: 'Deleted At',
      minWidth: undefined,
      flex: 1,
      resizable: false,
      filterable: false,
      sortable: false,
      disableColumnMenu: true,
      renderCell: (params) => <p className='p-0 m-0'>{formatDate(params.value)}</p>,
    },
    {
      field: 'action',
      headerName: fromStash ? '' : 'Action',
      minWidth: undefined,
      resizable: false,
      filterable: false,
      sortable: false,
      disableColumnMenu: true,
      renderHeader: () => (
        <div className='relative'>
          <Menu
            shadow='md'
            width={200}>
            <Tooltip label='Column Editor'>
              <Menu.Target>
                <Button variant='subtle'>
                  <IoMdSettings />
                </Button>
              </Menu.Target>
            </Tooltip>

            <Menu.Dropdown>
              {[...columns.filter((workspaceColumns) => workspaceColumns.field !== 'action')].map((column, index) => (
                <Menu.Item key={index}>
                  <FormControlLabel
                    key={column.field}
                    control={
                      <Checkbox
                        className='p-2'
                        disabled={!fromStash && column.field === 'deletedAt'}
                        checked={
                          fromStash
                            ? visibleColumns[column.field as ColumnKeys]
                            : visibleColumns[column.field as ColumnKeys] && column.field !== 'deletedAt'
                        }
                        onChange={() => handleToggle(column.field as ColumnKeys)}
                        onClick={(e) => e.stopPropagation()}
                      />
                    }
                    onClick={(e) => e.stopPropagation()}
                    label={column.headerName}
                  />
                </Menu.Item>
              ))}
            </Menu.Dropdown>
          </Menu>
        </div>
      ),
      renderCell: (params) => (
        <WorkspaceActionsMenu
          params={params}
          refetch={() => refetch()}
          openAddEditModal={open}
          setEditableRowValues={(value) => setEditableRowValues(value)}
        />
      ),
    },
  ];

  const filteredColumns = fromStash
    ? columns.filter((col) => visibleColumns[col.field as ColumnKeys])
    : columns.filter((col) => visibleColumns[col.field as ColumnKeys] && col.field !== 'deletedAt');

  const formatDate = (isoDate: string): string => {
    return format(new Date(isoDate), 'MMMM d, yyyy');
  };

  const handleToggle = (columnField: ColumnKeys) => {
    setVisibleColumns((prev) => ({
      ...prev,
      [columnField]: !prev[columnField],
    }));
  };

  return (
    <div>
      <div className='flex items-center justify-between'>
        <h2>Workspaces</h2>
        {findPermission(PrivilegeName.Create, PrivilegeGroup.Workspace) && (
          <Button
            data-testid='add-workspace'
            className='flex items-center'
            onClick={open}>
            <IoMdAdd />
            <span>Add Workspace</span>
          </Button>
        )}
      </div>
      <div className='mb-4 flex justify-between'>
        <div className='flex gap-4 relative'>
          <SearchComponent
            placeholder='Search Name'
            onChange={(value) => {
              dispatch(setSearchTitle(value));
              updatePageParams(1);
            }}
            value={name}
          />
          <Button
            data-testid='filter-workspace'
            variant='outline'
            onClick={() => setShowFilterDropdown((prev) => !prev)}>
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
          {showFilterDropdown && <WorkspaceFilterDropdown setShowFilterDropdown={(value) => setShowFilterDropdown(value)} />}
          <Button
            data-testid='sort-workspace'
            variant='outline'
            onClick={() => setShowSortDropdown((prev) => !prev)}>
            Sort By
          </Button>
          {showSortDropdown && <WorkspaceSortDropdown setShowSortDropdown={(value) => setShowSortDropdown(value)} />}
        </div>
      </div>
      <TableComponent
        columns={filteredColumns}
        rows={data?.listWorkSpace.workspace ?? []}
        rowCount={data?.listWorkSpace.pagination.totalRows ?? 0}
        page={data?.listWorkSpace.pagination.currentPage ?? 0}
        limit={limit}
        maxPage={data?.listWorkSpace.pagination.totalPage}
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
      <WorkspaceAddEditModal
        opened={opened}
        close={() => {
          close();
          setEditableRowValues(null);
        }}
        refetch={() => refetch()}
        editableRowValues={editableRowValues}
      />
    </div>
  );
}
