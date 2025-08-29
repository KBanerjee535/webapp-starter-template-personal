import { useState } from 'react';
import { Badge, Button, Menu, Tooltip } from '@mantine/core';
import { IoMdAdd } from 'react-icons/io';
import { useDebouncedValue, useDisclosure } from '@mantine/hooks';
import { useQuery } from '@apollo/client';
import { GridColDef } from '@mui/x-data-grid';
import { FaRegListAlt } from 'react-icons/fa';
import { BsGrid } from 'react-icons/bs';
import { IoFilterSharp } from 'react-icons/io5';
import { IoMdSettings } from 'react-icons/io';
import { Checkbox, FormControlLabel } from '@mui/material';
import { FaFolderOpen } from 'react-icons/fa';
import { MdFolderShared } from "react-icons/md";
import { useNavigate } from 'react-router-dom';

import useCustomPagination from 'Lib/hooks/useCustomPagination';
import { errorHandler } from 'Lib/errorHandler';
import TableComponent from 'Components/TableComponent/TableComponent';
import { formatDate } from 'Lib/dateFormatter';
import CustomPagination from 'Components/CustomPagination/CustomPagination';
import { useAppDispatch, useAppSelector } from 'Lib/Store/hooks';
import { RootState } from 'Lib/Store/Store';
import { MediaColumnKeys } from 'Page/Dashboard/Posts/Types/types';
import ShowTooltip from 'Components/ShowTooltip/ShowTooltip';
import { findPermission } from 'Lib/Guards/RolePermission/helpler';
import { PrivilegeGroup, PrivilegeName } from 'gql/graphql';
import UploadFolder from '../UploadMedia/UploadFolder';
import { LIST_FOLDER_QUERY } from 'graphql/folder/list-folder.query';
import FolderActionDropdownMenu from '../UploadMedia/FolderActionDropdownMenu';
import SearchComponent from 'Components/SearchComponent/SearchComponent';
import { setSearchTitle } from 'Lib/Store/FolderFilter/FolderFilter.Slice';
import FilterFolderComponent from '../FilterFolderComponent/FilterFolderComponent';
import { mediaManagementRoute } from '../media-management-route';

export default function MediaList() {
  const dispatch = useAppDispatch();
  const [listView, setListView] = useState(true);
  const [showFilterDropdown, setShowFilterDropdown] = useState(false);

  const [openedCreateFolderModal, { open, close }] = useDisclosure(false);

  const navigate = useNavigate();

  const { page, updatePageParams, limit } = useCustomPagination();

  const searchTitle = useAppSelector((state: RootState) => state.folderFilter.searchTitle);
  const filters = useAppSelector((state: RootState) => state.folderFilter.filters);
  const fromStash = useAppSelector((state: RootState) => state.folderFilter.fromStash);
  const filterCount = useAppSelector((state: RootState) => state.folderFilter.filterCount);
  const orderByField = useAppSelector((state: RootState) => state.folderFilter.sortByField);
  const orderBy = useAppSelector((state: RootState) => state.folderFilter.orderBy);

  const [debouncedFilter] = useDebouncedValue(searchTitle, 500);
  const filterNullable = filters[0].value !== null;

  const [visibleColumns, setVisibleColumns] = useState<Record<MediaColumnKeys, boolean>>({
    url: true,
    name: true,
    createdAt: true,
    updatedAt: true,
    size: true,
    action: true,
  });

  const {
    data,
    loading: fetchingFolderData,
    refetch,
  } = useQuery(LIST_FOLDER_QUERY, {
    variables: {
      listFolderInput: {
        fromStash: fromStash,
        name: debouncedFilter,
        orderBy: orderBy,
        orderByField: orderByField,
        page: page,
        pageSize: listView ? limit : 20,
      },
    },
    onError: (error) => {
      errorHandler({ error, showToast: true });
    },
    fetchPolicy: 'no-cache',
  });

  const folderColumns: GridColDef[] = [
    {
      field: 'name',
      headerName: 'Name',
      minWidth: 100,
      flex: 1,
      resizable: false,
      filterable: false,
      sortable: false,
      disableColumnMenu: true,
      renderCell: (params) => {
        return (
          <div className='flex gap-2 items-center'>
            <FaFolderOpen className='text-xl' />
            {params.value}
          </div>
        );
      },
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
      field: 'action',
      headerName: '',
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
              {folderColumns.map((column, index) => (
                <Menu.Item key={index}>
                  <FormControlLabel
                    key={column.field}
                    control={
                      <Checkbox
                        checked={visibleColumns[column.field as MediaColumnKeys]}
                        onChange={() => handleToggle(column.field as MediaColumnKeys)}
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
        <FolderActionDropdownMenu
          params={params}
          refetch={() => refetch()}
        />
      ),
    },
  ];

  const handleToggle = (columnField: MediaColumnKeys) => {
    setVisibleColumns((prev) => ({
      ...prev,
      [columnField]: !prev[columnField],
    }));
  };

  const filteredColumns = folderColumns.filter((col) => visibleColumns[col.field as MediaColumnKeys]);

  return (
    <div>
      <div className='flex items-center justify-between'>
        <h2>Media Library</h2>
        <ShowTooltip
          showTool={!findPermission(PrivilegeName.Create, PrivilegeGroup.Role)}
          message={'You are not permitted to perform this action.'}>
          <Button
            className=' font-normal'
            data-testid='upload_media'
            disabled={!findPermission(PrivilegeName.Create, PrivilegeGroup.Media)}
            onClick={open}>
            <IoMdAdd />
            <span className='ml-2'>Create Folder</span>
          </Button>
        </ShowTooltip>

        {openedCreateFolderModal && (
          <UploadFolder
            opened={openedCreateFolderModal}
            close={() => close()}
            refetch={() => refetch()}
          />
        )}
      </div>
      <div className='flex items-center gap-4 relative'>
        <SearchComponent
          placeholder='Search Folder'
          onChange={(value) => {
            dispatch(setSearchTitle(value));
            updatePageParams(1);
          }}
          value={searchTitle}
        />
        <div className='flex items-center border border-zinc-500 w-min my-2 rounded-md'>
          <Button
            variant='subtle'
            data-testid='list_view'
            onClick={() => setListView(true)}
            className={`${listView && 'bg-gray-200'}`}>
            <FaRegListAlt />
          </Button>
          <Button
            variant='subtle'
            data-testid='grid_view'
            onClick={() => setListView(false)}
            className={`${!listView && 'bg-gray-200'}`}>
            <BsGrid />
          </Button>
        </div>
        <Button
          variant='outline'
          data-testid='filter_view'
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
        {showFilterDropdown && <FilterFolderComponent setShowFilterDropdown={(value) => setShowFilterDropdown(value)} />}
      </div>
      {listView ? (
        <>
          <TableComponent
            columns={filteredColumns}
            rows={data?.listFolder.folders || []}
            rowCount={data?.listFolder.pagination.totalRows ?? 0}
            page={data?.listFolder.pagination.currentPage ?? 0}
            limit={limit}
            maxPage={data?.listFolder.pagination.totalPage}
            updatePageParams={updatePageParams}
            loading={fetchingFolderData}
            rowHeight={100}
            onRowClick={(params) => {
              navigate(mediaManagementRoute.viewFolder.fullPath(params.id));
            }}
          />
        </>
      ) : (
        <div className='flex flex-col justify-between h-[45rem] border border-zinc-400 p-7'>
          <div className='grid grid-cols-4 gap-4'>
            {data?.listFolder.folders.map((data) => (
              <Button
                key={data.id}
                variant='outline'
                justify='start'
                onClick={() => {
                  navigate(mediaManagementRoute.viewFolder.fullPath(data.id));
                }}
                className='rounded-md flex'>
                <MdFolderShared className='text-xl' />
                <span className='ml-2'>{data.name}</span>
              </Button>
            ))}
          </div>
          <CustomPagination
            rowCount={data?.listFolder.pagination.totalRows ?? 0}
            total={data?.listFolder.pagination.totalPage ?? 0}
            page={page}
            updatePageParams={updatePageParams}
            limit={limit}
            currentPageDataCount={data?.listFolder.pagination.currentPage ?? 0}
          />
        </div>
      )}
    </div>
  );
}
