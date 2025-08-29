/* eslint-disable max-lines */
import { useState } from 'react';
import { Badge, Button, Image, Menu, Tooltip } from '@mantine/core';
import { IoMdAdd } from 'react-icons/io';
import { useDisclosure } from '@mantine/hooks';
import { useQuery } from '@apollo/client';
import { GridColDef } from '@mui/x-data-grid';
import { FaRegListAlt } from 'react-icons/fa';
import { BsGrid } from 'react-icons/bs';
import { IoFilterSharp } from 'react-icons/io5';
import { IoMdSettings } from 'react-icons/io';
import { Checkbox, FormControlLabel } from '@mui/material';
import { filesize } from 'filesize';

import UploadMedia from '../UploadMedia/UploadMedia';
import useCustomPagination from 'Lib/hooks/useCustomPagination';
import { GET_MEDIA_LIST } from 'graphql/media/get-media-list.query';
import { errorHandler } from 'Lib/errorHandler';
import TableComponent from 'Components/TableComponent/TableComponent';
import { formatDate } from 'Lib/dateFormatter';
import CustomPagination from 'Components/CustomPagination/CustomPagination';
import MediaActionDropdownMenu from '../UploadMedia/MediaActionDropdownMenu';
import { useAppDispatch, useAppSelector } from 'Lib/Store/hooks';
import { RootState } from 'Lib/Store/Store';
import { MediaColumnKeys } from 'Page/Dashboard/Posts/Types/types';
import FilterMediaComponent from '../FilterMediaComponent/FilterMediaComponent';
import MediaDetailsModal from '../MediaDetailsModal/MediaDetailsModal';
import MediaEditModal from '../MediaEditModal/MediaEditModal';
import { setParamsId } from 'Lib/Store/SelectMediaId/SelectMediaId.Slice';
import { findPermission } from 'Lib/Guards/RolePermission/helpler';
import { PrivilegeGroup, PrivilegeName } from 'gql/graphql';
import MediaMimeTypeComponent from '../MediaMimeTypeComponent/MediaMimeTypeComponent';

export default function MediaFileList() {
  const [listView, setListView] = useState(true);
  const [mediaFileData, setMediaFileData] = useState<any | null>(null);
  const [showFilterDropdown, setShowFilterDropdown] = useState(false);

  const dispatch = useAppDispatch();

  const [openedUploadMediaModal, { open, close }] = useDisclosure(false);
  const [openedMediaDetails, { open: openMediaDetails, close: closeMediaDetails }] = useDisclosure(false);

  const [openedEditMediaModal, { open: openEditMediaModal, close: closeEditMediaModal }] = useDisclosure(false);

  const { page, updatePageParams, limit } = useCustomPagination();

  const filters = useAppSelector((state: RootState) => state.mediaFilter.filters);
  const fromStash = useAppSelector((state: RootState) => state.mediaFilter.fromStash);
  const filterCount = useAppSelector((state: RootState) => state.mediaFilter.filterCount);
  const orderByField = useAppSelector((state: RootState) => state.mediaFilter.sortByField);
  const orderBy = useAppSelector((state: RootState) => state.mediaFilter.orderBy);
  const selectedMediaId = useAppSelector((state: RootState) => state.selectMediaId.paramsId);

  const filterNullable = filters[0].value !== null;

  const [visibleColumns, setVisibleColumns] = useState<Record<MediaColumnKeys, boolean>>({
    url: true,
    name: true,
    createdAt: true,
    updatedAt: false,
    size: true,
    action: true,
  });

  const {
    data,
    loading: fetchingMediaData,
    refetch,
  } = useQuery(GET_MEDIA_LIST, {
    variables: {
      listMediaInput: {
        page: page,
        pageSize: listView ? limit : 20,
        fromStash: fromStash,
        orderByField: orderByField,
        orderBy: orderBy,
      },
    },
    onError: (error) => {
      errorHandler({ error, showToast: true });
    },
    fetchPolicy: 'no-cache',
  });

  const mediaColumns: GridColDef[] = [
    {
      field: 'url',
      headerName: 'File',
      maxWidth: 110,
      flex: 1,
      resizable: false,
      filterable: false,
      sortable: false,
      disableColumnMenu: true,
      renderCell: (params) => {
        return (
          <div className='w-[5.5rem] h-[5.5rem] my-1 flex items-center justify-center'>
            {params.row.mimeType.includes('image') && (
              <Image
                radius='md'
                src={`${params.value}`}
                className='w-full h-full'
              />
            )}
            <MediaMimeTypeComponent mimeType={params.row.mimeType} />
          </div>
        );
      },
    },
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
      field: 'size',
      headerName: 'Memory',
      minWidth: undefined,
      flex: 1,
      resizable: false,
      filterable: false,
      sortable: false,
      disableColumnMenu: true,
      renderCell: (params) => <span>{filesize(params.value, { standard: 'jedec' })}</span>,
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
              {mediaColumns.map((column, index) => (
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
        <MediaActionDropdownMenu
          params={params}
          refetch={() => refetch()}
          openedMediaDetails={openedMediaDetails}
          openMediaDetailsModal={openMediaDetails}
          openEditMediaModal={() => openEditMediaModal()}
          closeMediaDetails={() => closeMediaDetails()}
          setMediaFileData={setMediaFileData}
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

  const filteredColumns = mediaColumns.filter((col) => visibleColumns[col.field as MediaColumnKeys]);

  return (
    <div>
      <div className='flex items-center justify-between'>
        <h2>Media Library</h2>

        {findPermission(PrivilegeName.Create, PrivilegeGroup.Media) && (
          <Button
            className=' font-normal'
            data-testid='upload_media'
            onClick={open}>
            <IoMdAdd />
            <span className='ml-2'>Upload Media File</span>
          </Button>
        )}

        {openedUploadMediaModal && (
          <UploadMedia
            opened={openedUploadMediaModal}
            close={() => close()}
            refetch={() => refetch()}
          />
        )}
      </div>
      <div className='flex items-center gap-4 relative'>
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
        {showFilterDropdown && <FilterMediaComponent setShowFilterDropdown={(value) => setShowFilterDropdown(value)} />}
      </div>
      {listView ? (
        <>
          <TableComponent
            columns={filteredColumns}
            rows={data?.listMedia?.file || []}
            rowCount={data?.listMedia.pagination.totalRows ?? 0}
            page={data?.listMedia.pagination.currentPage ?? 0}
            limit={limit}
            maxPage={data?.listMedia.pagination.totalPage}
            updatePageParams={updatePageParams}
            loading={fetchingMediaData}
            rowHeight={100}
            onRowClick={(params) => {
              dispatch(setParamsId(params.id as string));
              openMediaDetails();
            }}
          />
        </>
      ) : (
        <div className='flex flex-col justify-between h-[45rem] border border-zinc-400 p-7'>
          <div className='flex gap-4 flex-wrap'>
            {data?.listMedia.file.map((image, index) => (
              <div
                key={index}
                role='presentation'
                onClick={() => {
                  dispatch(setParamsId(image.id));
                  openMediaDetails();
                }}
                className='w-32 h-32 rounded-md overflow-hidden border border-zinc-400'>
                <Image
                  src={`${image.url}`}
                  className='w-full h-full'
                />
              </div>
            ))}
          </div>
          <CustomPagination
            rowCount={data?.listMedia.pagination.totalRows ?? 0}
            total={data?.listMedia.pagination.totalPage ?? 0}
            page={page}
            updatePageParams={updatePageParams}
            limit={limit}
            currentPageDataCount={data?.listMedia.pagination.currentPage ?? 0}
          />
        </div>
      )}
      {selectedMediaId && (
        <>
          <MediaDetailsModal
            opened={openedMediaDetails}
            openEditMediaModal={() => openEditMediaModal()}
            close={() => closeMediaDetails()}
            mediaFileData={mediaFileData}
            setMediaFileData={setMediaFileData}
          />
          <MediaEditModal
            id={selectedMediaId}
            opened={openedEditMediaModal}
            close={() => closeEditMediaModal()}
            closeMediaDetails={() => closeMediaDetails()}
            mediaFileData={mediaFileData}
            setMediaFileData={setMediaFileData}
          />
        </>
      )}
    </div>
  );
}
