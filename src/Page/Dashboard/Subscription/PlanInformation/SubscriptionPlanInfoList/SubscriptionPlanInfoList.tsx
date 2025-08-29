import { useState } from 'react';
import { format } from 'date-fns';
import { IoMdAdd } from 'react-icons/io';
import { useQuery } from '@apollo/client';
import { RootState } from 'Lib/Store/Store';
import { GridColDef } from '@mui/x-data-grid';
import { Badge, Button } from '@mantine/core';
import { errorHandler } from 'Lib/errorHandler';
import { ColumnKeys, columnType } from '../types';
import { IoArrowBackOutline } from 'react-icons/io5';
import { useNavigate, useParams } from 'react-router-dom';
import useCustomPagination from 'Lib/hooks/useCustomPagination';
import { useAppDispatch, useAppSelector } from 'Lib/Store/hooks';
import { useDebouncedValue, useDisclosure } from '@mantine/hooks';
import { findPermission } from 'Lib/Guards/RolePermission/helpler';
import { FaRegCheckCircle, FaRegTimesCircle } from 'react-icons/fa';
import TableComponent from 'Components/TableComponent/TableComponent';
import SearchComponent from 'Components/SearchComponent/SearchComponent';
import SubscriptionInfoSortDropdown from './SubscriptionInfoSortDropdown';
import SubscriptionPlanInfoActionMenu from './SubscriptionPlanInfoActionMenu';
import { setSearchTitle } from 'Lib/Store/Subscription/SubscriptionInfo.slice';
import { PrivilegeGroup, PrivilegeName, SubscriptionFeature } from 'gql/graphql';
import SubscriptionPlanInfoColumnDropdown from './SubscriptionPlanInfoColumnDropdown';
import SubscriptionPlanInfoFilterDropdown from './SubscriptionPlanInfoFilterDropdown';
import { subscriptionPlanManagementRoute } from '../../Plan/subscription-plan-management-routes';
import AddEditSubscriptionPlan from '../AddEditSubscriptionPlanInfo/AddEditSubscriptionPlanInfo';
import { SUBSCRIPTION_PLAN_INFO } from 'graphql/subscription/planInfo/get-subscription-plan-info.query';
import DeleteSubscriptionInfoPlan from '../DeleteSubscriptionPlanInfo/DeleteSubscriptionPlanInfo';

export default function SubscriptionPlanInfoList() {
  const navigate = useNavigate();
  const dispatch = useAppDispatch();
  const { id: planId } = useParams();
  const { updatePageParams, limit, page } = useCustomPagination();
  const [showSortDropdown, setShowSortDropdown] = useState<boolean>(false);
  const [showFilterDropdown, setShowFilterDropdown] = useState<boolean>(false);
  const filter = useAppSelector((state: RootState) => state.subscriptionInfo.subscriptionPlanInfoFilter);
  const [debouncedFilter] = useDebouncedValue(filter.searchTitle, 300);
  const [addEditModal, { open: openAddEdit, close: closeAddEdit }] = useDisclosure(false);

  // //edit modal states
  const editableRowInitialState = { title: '', description: '', feature: SubscriptionFeature.Media, enabled: false, id: '' };
  const [editableRowData, setEditableRowData] = useState<columnType>(editableRowInitialState);

  // //delete modal states
  const [deleteModal, { open: deleteModalOpen, close: deleteModalClose }] = useDisclosure(false);
  const [id, setId] = useState<string>();

  const { data, loading, refetch } = useQuery(SUBSCRIPTION_PLAN_INFO, {
    variables: {
      listPlanInfoInput: {
        page,
        planId: planId as string,
        title: debouncedFilter,
        orderBy: filter.orderBy,
        fromStash: filter.fromStash,
        orderByField: filter.orderByField,
      },
    },
    onError: (error) => errorHandler({ error, showToast: true }),
  });

  //columns values
  const [visibleColumns, setVisibleColumns] = useState<Record<ColumnKeys, boolean>>({
    title: true,
    description: true,
    feature: true,
    enabled: true,
    createdAt: false,
    updatedAt: false,
    deletedAt: false,
    action: true,
  });

  const columns: GridColDef[] = [
    {
      field: 'title',
      headerName: 'Title',
      minWidth: undefined,
      flex: 0.6,
      resizable: false,
      filterable: false,
      sortable: false,
      disableColumnMenu: true,
    },
    {
      field: 'description',
      headerName: 'Description',
      minWidth: undefined,
      flex: 0.8,
      resizable: false,
      filterable: false,
      sortable: false,
      disableColumnMenu: true,
    },
    {
      field: 'feature',
      headerName: 'Feature',
      minWidth: undefined,
      flex: 0.5,
      resizable: false,
      filterable: false,
      sortable: false,
      disableColumnMenu: true,
    },
    {
      field: 'enabled',
      headerName: 'Enabled',
      minWidth: undefined,
      resizable: false,
      filterable: false,
      sortable: false,
      disableColumnMenu: true,
      renderCell(params) {
        return (
          <div className={` flex justify-center items-center h-full ${params.row.enabled ? 'text-green-600' : 'text-red-500'} `}>
            {params.row.enabled ? <FaRegCheckCircle size={16} /> : <FaRegTimesCircle size={17} />}
          </div>
        );
      },
    },
    {
      field: 'createdAt',
      headerName: 'Created On',
      minWidth: undefined,
      flex: 0.6,
      resizable: false,
      filterable: false,
      sortable: false,
      disableColumnMenu: true,
      renderCell: (params) => <p className='p-0 m-0'>{format(new Date(params.value), 'd MMMM, yyyy')}</p>,
    },
    {
      field: 'updatedAt',
      headerName: 'Updated On',
      minWidth: undefined,
      flex: 0.6,
      resizable: false,
      filterable: false,
      sortable: false,
      disableColumnMenu: true,
      renderCell: (params) => <p className='p-0 m-0'>{format(new Date(params.value), 'd MMMM, yyyy')}</p>,
    },
    {
      field: 'deletedAt',
      headerName: 'Deleted On',
      minWidth: undefined,
      flex: 0.6,
      resizable: false,
      filterable: false,
      sortable: false,
      disableColumnMenu: true,
      renderCell: (params) => <p className='p-0 m-0'>{format(new Date(params.value), 'd MMMM, yyyy')}</p>,
    },
    {
      field: 'action',
      headerName: 'Action',
      minWidth: undefined,
      resizable: false,
      filterable: false,
      sortable: false,
      disableColumnMenu: true,
      renderHeader: () => (
        <SubscriptionPlanInfoColumnDropdown
          columns={columns}
          visibleColumns={visibleColumns}
          handleToggle={(field: ColumnKeys) =>
            setVisibleColumns((prev) => ({
              ...prev,
              [field]: !prev[field],
            }))
          }
        />
      ),
      renderCell: (params) => (
        <SubscriptionPlanInfoActionMenu
          editCallback={() => {
            setEditableRowData(params.row);
            openAddEdit();
          }}
          deleteCallback={() => {
            deleteModalOpen();
            setId(params.row.id);
          }}
        />
      ),
    },
  ];

  return (
    <div>
      <div className='flex items-center justify-between my-6'>
        <div className='flex justify-end items-end gap-2 '>
          <Button
            onClick={() => navigate(subscriptionPlanManagementRoute.subscriptionPlanList.path)}
            className=' bg-transparent hover:bg-transparent text-blue-500 hover:text-blue-800 p-0 m-0'>
            <IoArrowBackOutline size={18} />
          </Button>
          <div className='text-2xl font-bold '> Subscription Plan Information</div>
        </div>

        {findPermission(PrivilegeName.Create, PrivilegeGroup.Subscription) && (
          <Button
            onClick={() => openAddEdit()}
            className='flex items-center'>
            <IoMdAdd />
            <span>Add Plan Info</span>
          </Button>
        )}
      </div>

      <div className=' mt-8 mb-4 flex gap-4 items-center justify-start'>
        <SearchComponent
          placeholder='Search Name'
          onChange={(value) => {
            dispatch(setSearchTitle(value));
            updatePageParams(1);
          }}
          value={filter.searchTitle}
        />

        <div className=' relative'>
          <Button
            variant='outline'
            onClick={() => setShowSortDropdown((prev) => !prev)}>
            Sort By
          </Button>
          {showSortDropdown && (
            <SubscriptionInfoSortDropdown setShowSortDropdown={(value: boolean) => setShowSortDropdown(value)} />
          )}
        </div>

        <div className=' relative w-full'>
          <Button
            variant='outline'
            onClick={() => setShowFilterDropdown((prev) => !prev)}>
            Filter
            {filter.filterCount !== 0 && filter.filters[0].value !== null && (
              <Badge
                className='ml-2'
                size='xs'
                circle>
                {filter.filterCount}
              </Badge>
            )}
          </Button>
          {showFilterDropdown && (
            <SubscriptionPlanInfoFilterDropdown setShowFilterDropdown={(value: boolean) => setShowFilterDropdown(value)} />
          )}
        </div>
      </div>

      <TableComponent
        columns={columns.filter((col) => visibleColumns[col.field as ColumnKeys])}
        rows={data?.listPlanInfo.planInfoList ?? []}
        rowCount={data?.listPlanInfo.pagination.totalRows ?? 0}
        page={data?.listPlanInfo.pagination.currentPage ?? 0}
        limit={limit}
        maxPage={data?.listPlanInfo.pagination.totalPage}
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

      {addEditModal && (
        <AddEditSubscriptionPlan
          opened={addEditModal}
          close={() => {
            closeAddEdit();
            setEditableRowData(editableRowInitialState);
            refetch();
          }}
          id={planId as string}
          data={editableRowData}
        />
      )}

      {deleteModal && (
        <DeleteSubscriptionInfoPlan
          opened={deleteModal}
          close={deleteModalClose}
          id={id as string}
          onComplete={() => {
            deleteModalClose();
            setId('');
            refetch();
          }}
        />
      )}
    </div>
  );
}
