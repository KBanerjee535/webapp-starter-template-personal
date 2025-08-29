import { useQuery } from '@apollo/client';
import { useState } from 'react';
import { IoFilterSharp } from 'react-icons/io5';
import { GridColDef } from '@mui/x-data-grid';
import { FormControlLabel, Checkbox } from '@mui/material';
import { IoMdSettings } from 'react-icons/io';
import { Badge, Button, Menu, Tooltip } from '@mantine/core';
import { useDebouncedValue } from '@mantine/hooks';
import { errorHandler } from 'Lib/errorHandler';
import { IoMdAdd } from 'react-icons/io';
import { useNavigate } from 'react-router-dom';
import { ColumnKeys } from 'Page/Dashboard/Posts/Types/types';
import { postManagementRoute } from '../posts-management-route';
import EditPostDropdownMenu from '../AddEditPost/EditPostDropdownMenu';
import TableComponent from 'Components/TableComponent/TableComponent';
import useCustomPagination from 'Lib/hooks/useCustomPagination';
import SearchComponent from 'Components/SearchComponent/SearchComponent';
import FilterPostComponent from '../FilterPostComponent/FilterPostComponent';
import { useAppDispatch, useAppSelector } from 'Lib/Store/hooks';
import { RootState } from 'Lib/Store/Store';
import { setSearchTitle } from 'Lib/Store/PostFilter/PostFilter.Slice';
import { formatDate } from 'Lib/dateFormatter';
import { GET_POST_LIST_QUERY } from 'graphql/post/get-post-list.query';
import { findPermission } from 'Lib/Guards/RolePermission/helpler';
import { PrivilegeGroup, PrivilegeName } from 'gql/graphql';

export default function PostsList() {
  const dispatch = useAppDispatch();
  const { page, updatePageParams, limit } = useCustomPagination();
  const navigate = useNavigate();
  const [showFilterDropdown, setShowFilterDropdown] = useState(false);

  const searchTitle = useAppSelector((state: RootState) => state.postFilter.searchTitle);
  const fromStash = useAppSelector((state: RootState) => state.postFilter.fromStash);
  const authorId = useAppSelector((state: RootState) => state.postFilter.authorId);
  const sortByField = useAppSelector((state: RootState) => state.postFilter.sortByField);
  const orderBy = useAppSelector((state: RootState) => state.postFilter.orderBy);
  const filters = useAppSelector((state: RootState) => state.postFilter.filters);
  const filterCount = useAppSelector((state: RootState) => state.postFilter.filterCount);

  const filterNullable = filters[0].value !== null;

  const [visibleColumns, setVisibleColumns] = useState<Record<ColumnKeys, boolean>>({
    title: true,
    authorId: true,
    createdAt: true,
    updatedAt: false,
    published: true,
    action: true,
  });

  const [debouncedFilter] = useDebouncedValue(searchTitle, 500);

  const { data, loading, refetch } = useQuery(GET_POST_LIST_QUERY, {
    variables: {
      getPostListInput: {
        title: debouncedFilter,
        page: page,
        orderByField: sortByField,
        orderBy: orderBy,
        fromStash: fromStash,
        authorId: authorId ? authorId : undefined,
      },
    },
    onError: (error) => {
      errorHandler({ error, showToast: true });
    },
    fetchPolicy: 'no-cache',
  });

  const postList = data?.getPostList.posts || [];

  const columns: GridColDef[] = [
    {
      field: 'title',
      headerName: 'Title',
      minWidth: undefined,
      flex: 1,
      resizable: false,
      filterable: false,
      sortable: false,
      disableColumnMenu: true,
    },
    {
      field: 'authorId',
      headerName: 'Created By',
      minWidth: undefined,
      flex: 1,
      resizable: false,
      filterable: false,
      sortable: false,
      disableColumnMenu: true,
      renderCell: (params) => <p className='p-0 m-0'>{params.row.author.name}</p>,
    },
    {
      field: 'createdAt',
      headerName: 'Created At',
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
      headerName: 'Updated At',
      minWidth: undefined,
      flex: 1,
      resizable: false,
      filterable: false,
      sortable: false,
      disableColumnMenu: true,
      renderCell: (params) => <p className='p-0 m-0'>{formatDate(params.value)}</p>,
    },
    {
      field: 'published',
      headerName: 'Status',
      minWidth: 120,
      resizable: false,
      filterable: false,
      sortable: false,
      disableColumnMenu: true,
      renderCell: (params) => (
        <div
          className={`py-0 px-4 my-2 w-min ${
            params.value
              ? 'border-green-400 bg-green-200 text-center text-green-500'
              : ' border-orange-400 bg-orange-200 text-center text-orange-500'
          } border rounded-md font-semibold leading-8 `}>
          {params.value ? 'Published' : 'Draft'}
        </div>
      ),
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
              {columns.map((column, index) => (
                <Menu.Item key={index}>
                  <FormControlLabel
                    key={column.field}
                    control={
                      <Checkbox
                        checked={visibleColumns[column.field as ColumnKeys]}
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
        <EditPostDropdownMenu
          params={params}
          refetch={() => refetch()}
        />
      ),
    },
  ];

  const handleToggle = (columnField: ColumnKeys) => {
    setVisibleColumns((prev) => ({
      ...prev,
      [columnField]: !prev[columnField],
    }));
  };

  const filteredColumns = columns.filter((col) => visibleColumns[col.field as ColumnKeys]);

  return (
    <div>
      <div className='flex items-center justify-between'>
        <h2>Posts</h2>
        {findPermission(PrivilegeName.Create, PrivilegeGroup.Post) && (
          <Button
            className='flex items-center'
            onClick={() => navigate(postManagementRoute.addPost.fullPath)}>
            <IoMdAdd />
            <span>Add</span>
          </Button>
        )}
      </div>
      <div className='mb-4 flex justify-between'>
        <div className='flex gap-4 relative'>
          <SearchComponent
            placeholder='Search Title'
            onChange={(value) => {
              dispatch(setSearchTitle(value));
              updatePageParams(1);
            }}
            value={searchTitle}
          />
          <Button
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
          {showFilterDropdown && <FilterPostComponent setShowFilterDropdown={(value) => setShowFilterDropdown(value)} />}
        </div>
      </div>
      <TableComponent
        columns={filteredColumns}
        rows={postList}
        rowCount={data?.getPostList.pagination.totalRows ?? 0}
        page={data?.getPostList.pagination.currentPage ?? 0}
        limit={limit}
        maxPage={data?.getPostList.pagination.totalPage}
        updatePageParams={updatePageParams}
        loading={loading}
        onRowClick={(params, event) => {
          event?.preventDefault();
          event?.stopPropagation();

          navigate(postManagementRoute.viewPost.fullPath(params.id));
        }}
        sx={{
          '.MuiDataGrid-cell': {
            cursor: 'normal',
          },
        }}
      />
    </div>
  );
}
