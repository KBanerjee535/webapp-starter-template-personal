import { useQuery } from '@apollo/client';
import { Badge, Button, Modal } from '@mantine/core';
import { GridColDef } from '@mui/x-data-grid';
import TableComponent from 'Components/TableComponent/TableComponent';
import { PrivilegeGroup, PrivilegeName } from 'gql/graphql';
import { SUBSCRIPTION_PLAN_LIST } from 'graphql/subscription/subscription-plan-list.query';
import { errorHandler } from 'Lib/errorHandler';
import { findPermission } from 'Lib/Guards/RolePermission/helpler';
import useCustomPagination from 'Lib/hooks/useCustomPagination';
import { useState } from 'react';
import { IoMdAdd } from 'react-icons/io';
import { addSubscriptionPlanSchemaType, ColumnKeys } from '../types';
import SubscriptionPlanColumnDropdown from '../Components/SubscriptionPlanColumnDropdown';
import { format } from 'date-fns';
import { useAppDispatch, useAppSelector } from 'Lib/Store/hooks';
import { RootState } from 'Lib/Store/Store';
import SubscriptionSortDropdown from '../Components/SubscriptionSortDropdown';
import SearchComponent from 'Components/SearchComponent/SearchComponent';
import { setSearchTitle } from 'Lib/Store/Subscription/Subscription.slice';
import { useDebouncedValue, useDisclosure } from '@mantine/hooks';
import SubscriptionPlanFilterDropdown from '../Components/SubscriptionPlanFilterDropdown';
import { useNavigate } from 'react-router-dom';
import { subscriptionPlanManagementRoute } from '../subscription-plan-management-routes';
import SubscriptionPlanActionMenu from '../Components/SubscriptionPlanActionMenu';
import AddEditSubscriptionPlan from '../AddEditSubscriptionPlan/AddEditSubscriptionPlan';
import DeleteSubscriptionPlan from '../DeleteSubscriptionPlan/DeleteSubscriptionPlan';
import { FaRegCheckCircle, FaRegTimesCircle } from 'react-icons/fa';

export default function SubscriptionPlanList() {
  const navigate = useNavigate();
  const dispatch = useAppDispatch();
  const { updatePageParams, limit, page } = useCustomPagination();
  const filter = useAppSelector((state: RootState) => state.subscription.subscriptionPlanFilter);
  const [showSortDropdown, setShowSortDropdown] = useState<boolean>(false);
  const [showFilterDropdown, setShowFilterDropdown] = useState<boolean>(false);
  const [debouncedFilter] = useDebouncedValue(filter.searchTitle, 300);

  //edit modal states
  const [editOpen, { open: editModalOpen, close: editModalClose }] = useDisclosure(false);
  const editableRowInitialState = { name: '', description: '', durationDays: 0, price: 0, currency: '', isActive: false, id: '' };
  const [editableRowData, setEditableRowData] = useState<addSubscriptionPlanSchemaType>(editableRowInitialState);

  //delete modal states
  const [deleteOpen, { open: deleteModalOpen, close: deleteModalClose }] = useDisclosure(false);
  const [id, setId] = useState<string>();

  const { data, loading, refetch } = useQuery(SUBSCRIPTION_PLAN_LIST, {
    variables: {
      listSubscriptionPlanInput: {
        page,
        name: debouncedFilter,
        orderBy: filter.orderBy,
        fromStash: filter.fromStash,
        orderByField: filter.orderByField,
      },
    },
    onError: (error) => errorHandler({ error, showToast: true }),
  });

  //columns values
  const [visibleColumns, setVisibleColumns] = useState<Record<ColumnKeys, boolean>>({
    name: true,
    description: true,
    price: true,
    durationDays: true,
    isActive: true,
    createdAt: false,
    updatedAt: false,
    deletedAt: false,
    action: true,
  });

  const columns: GridColDef[] = [
    {
      field: 'name',
      headerName: 'Name',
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
      flex: 1,
      resizable: false,
      filterable: false,
      sortable: false,
      disableColumnMenu: true,
    },
    {
      field: 'price',
      headerName: 'Price',
      minWidth: undefined,
      flex: 0.5,
      resizable: false,
      filterable: false,
      sortable: false,
      disableColumnMenu: true,
      renderCell: (params) => (
        <p className='p-0 m-0'>
          {params.row.price} {params.row.currency}
        </p>
      ),
    },
    {
      field: 'durationDays',
      headerName: 'Duration (in days)',
      minWidth: undefined,
      flex: 0.5,
      resizable: false,
      filterable: false,
      sortable: false,
      disableColumnMenu: true,
    },
    {
      field: 'isActive',
      headerName: 'Active',
      minWidth: undefined,
      resizable: false,
      filterable: false,
      sortable: false,
      disableColumnMenu: true,
      renderCell(params) {
        return (
          <div className={` flex justify-center items-center h-full ${params.row.isActive ? 'text-green-600' : 'text-red-500'} `}>
            {params.row.isActive ? <FaRegCheckCircle size={16} /> : <FaRegTimesCircle size={17} />}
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
        <SubscriptionPlanColumnDropdown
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
        <SubscriptionPlanActionMenu
          editCallback={() => {
            editModalOpen();
            setEditableRowData(params.row);
          }}
          deleteCallback={() => {
            deleteModalOpen();
            setId(params.row.id);
          }}
          id={params.row.id}
        />
      ),
    },
  ];

  return (
    <div>
      <div className='flex items-center justify-between'>
        <h2>Subscription Plans</h2>
        {findPermission(PrivilegeName.Create, PrivilegeGroup.Subscription) && (
          <Button
            data-testid='add-new-plan'
            onClick={() => navigate(subscriptionPlanManagementRoute.addSubscriptionPlan.path)}
            className='flex items-center'>
            <IoMdAdd />
            <span>Add New Plan</span>
          </Button>
        )}
      </div>

      <div className=' my-4 flex gap-4 items-center justify-start'>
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
            data-testid='sort-by'
            variant='outline'
            onClick={() => setShowSortDropdown((prev) => !prev)}>
            Sort By
          </Button>
          {showSortDropdown && <SubscriptionSortDropdown setShowSortDropdown={(value: boolean) => setShowSortDropdown(value)} />}
        </div>

        <div className=' relative w-full'>
          <Button
            data-testid='filter'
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
            <SubscriptionPlanFilterDropdown setShowFilterDropdown={(value: boolean) => setShowFilterDropdown(value)} />
          )}
        </div>
      </div>

      <TableComponent
        columns={columns.filter((col) => visibleColumns[col.field as ColumnKeys])}
        rows={data?.listSubscriptionPlan.subscriptionPlans ?? []}
        rowCount={data?.listSubscriptionPlan.pagination.totalRows ?? 0}
        page={data?.listSubscriptionPlan.pagination.currentPage ?? 0}
        limit={limit}
        maxPage={data?.listSubscriptionPlan.pagination.totalPage}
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

      {/* edit modal */}
      <Modal
        size={'xl'}
        opened={editOpen}
        onClose={editModalClose}
        title='Edit Subscription Plan'>
        <AddEditSubscriptionPlan
          data={editableRowData}
          onComplete={() => {
            editModalClose();
            refetch();
            setEditableRowData(editableRowInitialState);
          }}
        />
      </Modal>

      {/* delete modal */}
      <DeleteSubscriptionPlan
        opened={deleteOpen}
        close={deleteModalClose}
        id={id as string}
        onComplete={() => {
          deleteModalClose();
          refetch();
          setId('');
        }}
      />
    </div>
  );
}
