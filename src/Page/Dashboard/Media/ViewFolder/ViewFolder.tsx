/* eslint-disable max-lines */
import { useMutation, useQuery } from '@apollo/client';
import { IoMdAdd, IoMdSettings } from 'react-icons/io';
import { Badge, Button, Menu, TextInput, Tooltip } from '@mantine/core';
import { useNavigate, useParams } from 'react-router-dom';
import { FaRegListAlt, FaFolderOpen } from 'react-icons/fa';
import { BsGrid } from 'react-icons/bs';
import { FaRegFolderOpen, FaCheck, FaRegFolder } from 'react-icons/fa6';
import { CiEdit } from 'react-icons/ci';
import { RxCross2 } from 'react-icons/rx';
import { IoFilterSharp } from 'react-icons/io5';
import { Checkbox, FormControlLabel } from '@mui/material';
import { GridColDef } from '@mui/x-data-grid';
import { useDebouncedValue, useDisclosure } from '@mantine/hooks';
import { useEffect, useState } from 'react';
import { zodResolver } from '@hookform/resolvers/zod';
import { MdKeyboardBackspace } from 'react-icons/md';

import { PrivilegeGroup, PrivilegeName } from 'gql/graphql';
import { errorHandler } from 'Lib/errorHandler';
import { GET_FOLDER_QUERY } from 'graphql/folder/get-folder.query';
import { findPermission } from 'Lib/Guards/RolePermission/helpler';
import ShowTooltip from 'Components/ShowTooltip/ShowTooltip';
import UploadFolder from '../UploadMedia/UploadFolder';
import { UPDATE_FOLDER_MUTATION } from 'graphql/folder/update-folder.mutation';
import { folderSchema } from 'validators/folderSchema';
import { FormProvider, useForm } from 'react-hook-form';
import { LIST_FOLDER_QUERY } from 'graphql/folder/list-folder.query';
import { useAppDispatch, useAppSelector } from 'Lib/Store/hooks';
import useCustomPagination from 'Lib/hooks/useCustomPagination';
import { RootState } from 'Lib/Store/Store';
import { MediaColumnKeys } from 'Page/Dashboard/Posts/Types/types';
import { formatDate } from 'Lib/dateFormatter';
import FolderActionDropdownMenu from '../UploadMedia/FolderActionDropdownMenu';
import SearchComponent from 'Components/SearchComponent/SearchComponent';
import { setSearchTitle } from 'Lib/Store/FolderFilter/FolderFilter.Slice';
import FilterFolderComponent from '../FilterFolderComponent/FilterFolderComponent';
import TableComponent from 'Components/TableComponent/TableComponent';
import { mediaManagementRoute } from '../media-management-route';
import CustomPagination from 'Components/CustomPagination/CustomPagination';

export default function ViewFolder() {
  const dispatch = useAppDispatch();
  const { id } = useParams();
  const [listView, setListView] = useState(true);
  const [editFolderName, setEditFolderName] = useState(false);
  const [showFilterDropdown, setShowFilterDropdown] = useState(false);

  const navigate = useNavigate();

  const [openedCreateFolderModal, { open, close }] = useDisclosure(false);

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

  const { data, refetch } = useQuery(GET_FOLDER_QUERY, {
    variables: {
      getFolderInput: {
        id: id || '',
      },
    },
    onError: (error) => {
      errorHandler({ error, showToast: true });
    },
    fetchPolicy: 'no-cache',
  });

  const [updateFolderName, { loading }] = useMutation(UPDATE_FOLDER_MUTATION);

  const form = useForm({
    resolver: zodResolver(folderSchema),
  });

  const handleUpdateFolderName = (values: any) => {
    updateFolderName({
      variables: {
        updateFolderInput: {
          id: id || '',
          name: values.name,
        },
      },
      onCompleted: () => {
        refetch();
        setEditFolderName(false);
      },
      onError: (error) => {
        errorHandler({ error, showToast: true });
      },
    });
  };

  const {
    data: subFoldersData,
    loading: fetchingFolderData,
    refetch: refetchingSubFolderData,
  } = useQuery(LIST_FOLDER_QUERY, {
    variables: {
      listFolderInput: {
        fromStash: fromStash,
        name: debouncedFilter,
        orderBy: orderBy,
        orderByField: orderByField,
        page: page,
        pageSize: listView ? limit : 20,
        parentId: id,
      },
    },
    onError: (error) => {
      errorHandler({ error, showToast: true });
    },
    fetchPolicy: 'no-cache',
  });

  const handleToggle = (columnField: MediaColumnKeys) => {
    setVisibleColumns((prev) => ({
      ...prev,
      [columnField]: !prev[columnField],
    }));
  };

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
          refetch={() => refetchingSubFolderData()}
        />
      ),
    },
  ];

  const filteredColumns = folderColumns.filter((col) => visibleColumns[col.field as MediaColumnKeys]);

  useEffect(() => {
    if (data?.getFolder) {
      form.reset({
        name: data.getFolder.name || '',
      });
    }
  }, [data, form]);

  return (
    <div>
      <div className='flex items-center justify-between'>
        <h1 className='text-xl flex items-center gap-4'>
          <Button
            variant='subtle'
            onClick={() => navigate(-1)}>
            <MdKeyboardBackspace className='text-xl' />
          </Button>
          <FaRegFolderOpen />
          {!editFolderName ? (
            <>
              <span className='font-semibold'>{data?.getFolder.name}</span>
              {PrivilegeName.Update && PrivilegeGroup.Media && (
                <Button
                  variant='subtle'
                  color='green'
                  onClick={() => setEditFolderName((prev) => !prev)}>
                  <CiEdit className='text-xl' />
                </Button>
              )}
            </>
          ) : (
            <FormProvider {...form}>
              <form
                onSubmit={form.handleSubmit(handleUpdateFolderName)}
                className='flex items-center gap-4'>
                <TextInput
                  {...form.register('name')}
                  defaultValue={data?.getFolder.name}
                  value={form.watch('name')}
                  placeholder='Enter folder name'
                />
                <Button
                  type='submit'
                  variant='subtle'
                  color='green'
                  loading={loading}>
                  <FaCheck className='text-xl' />
                </Button>
                <Button
                  type='button'
                  variant='subtle'
                  color='red'
                  onClick={() => setEditFolderName(false)}>
                  <RxCross2 className='text-xl font-semibold' />
                </Button>
              </form>
            </FormProvider>
          )}
        </h1>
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
            refetch={() => refetchingSubFolderData()}
            defaultParentId={id}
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
            rows={subFoldersData?.listFolder.folders || []}
            rowCount={subFoldersData?.listFolder.pagination.totalRows ?? 0}
            page={subFoldersData?.listFolder.pagination.currentPage ?? 0}
            limit={limit}
            maxPage={subFoldersData?.listFolder.pagination.totalPage}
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
            {subFoldersData?.listFolder.folders.map((data) => (
              <Button
                key={data.id}
                variant='outline'
                color='cyan'
                onClick={() => {
                  navigate(mediaManagementRoute.viewFolder.fullPath(data.id));
                }}
                className='rounded-md flex items-center'>
                <FaRegFolder />
                <span className='ml-2'>{data.name}</span>
              </Button>
            ))}
          </div>
          <CustomPagination
            rowCount={subFoldersData?.listFolder.pagination.totalRows ?? 0}
            total={subFoldersData?.listFolder.pagination.totalPage ?? 0}
            page={page}
            updatePageParams={updatePageParams}
            limit={limit}
            currentPageDataCount={subFoldersData?.listFolder.pagination.currentPage ?? 0}
          />
        </div>
      )}
    </div>
  );
}
