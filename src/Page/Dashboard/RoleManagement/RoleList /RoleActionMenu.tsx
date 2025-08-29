import { Button, Menu } from '@mantine/core';
import { MdDelete } from 'react-icons/md';
import { GoKebabHorizontal } from 'react-icons/go';
import { RiEdit2Fill } from 'react-icons/ri';
import { GridRenderCellParams, GridTreeNodeWithRender } from '@mui/x-data-grid';
import { MdOutlineAssignmentInd } from 'react-icons/md';
import { MdOutlineManageAccounts } from 'react-icons/md';
import { AssignUnassignModal } from '../Modals/AssignUnassignModal';
import { useDisclosure } from '@mantine/hooks';
import { useNavigate } from 'react-router-dom';
import { roleManagementRoute } from '../role-management-route';
import { findPermission } from 'Lib/Guards/RolePermission/helpler';
import { PrivilegeGroup, PrivilegeName } from 'gql/graphql';

export default function RoleActionMenu({
  params,
  handleEditRole,
  handleDeleteRole,
}: {
  params: GridRenderCellParams<any, any, any, GridTreeNodeWithRender>;
  handleEditRole: (id: string) => void;
  handleDeleteRole: (id: string) => void;
}) {
  const [opened, { open, close }] = useDisclosure();
  const navigate = useNavigate();
  return (
    <>
      <Menu>
        <Menu.Target>
          <Button
            data-testid='expose-menu'
            onClick={(e) => e.stopPropagation()}
            className='bg-transparent hover:bg-transparent text-zinc-600 hover:text-zinc-600 w-full h-full'>
            <GoKebabHorizontal />
          </Button>
        </Menu.Target>
        <Menu.Dropdown>
          {!params.row.deletedAt && findPermission(PrivilegeName.Update, PrivilegeGroup.Role) && (
            <Menu.Item
              data-testid='edit'
              onClick={() => handleEditRole(params.row.id)}>
              <div className='flex items-center gap-2 cursor-pointer font-semibold text-green-700'>
                <RiEdit2Fill />
                <span> Edit</span>
              </div>
            </Menu.Item>
          )}
          {findPermission(PrivilegeName.Delete, PrivilegeGroup.Role) && (
            <Menu.Item
              data-testid='delete'
              onClick={() => handleDeleteRole(params.row.id)}>
              <div className='flex items-center gap-2 cursor-pointer font-semibold text-red-500'>
                <MdDelete />
                <span>Delete</span>
              </div>
            </Menu.Item>
          )}

          {findPermission(PrivilegeName.Update, PrivilegeGroup.User) && (
            <Menu.Item
              data-testid='manage-users'
              onClick={() => open()}>
              <div className='flex items-center gap-2 cursor-pointer font-semibold text-gray-800'>
                <MdOutlineManageAccounts />
                <span>Manage Users</span>
              </div>
            </Menu.Item>
          )}

          {findPermission(PrivilegeName.Read, PrivilegeGroup.User) && (
            <Menu.Item
              data-testid='view-assigned-users'
              onClick={() => navigate(roleManagementRoute.assignedUsers.fullPath(params.row.id))}>
              <div className='flex items-center gap-2 cursor-pointer font-semibold '>
                <MdOutlineAssignmentInd />
                <span>View Assigned Users</span>
              </div>
            </Menu.Item>
          )}
        </Menu.Dropdown>
      </Menu>

      <AssignUnassignModal
        opened={opened}
        close={close}
        roleId={params.row.id}
      />
    </>
  );
}
