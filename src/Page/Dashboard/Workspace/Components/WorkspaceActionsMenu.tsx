import { Button, Menu } from '@mantine/core';
import { MdDelete } from 'react-icons/md';
import { MdOutlineModeEdit } from 'react-icons/md';
import { GridRenderCellParams, GridTreeNodeWithRender } from '@mui/x-data-grid';
import { MdPerson2 } from 'react-icons/md';
import { GoKebabHorizontal } from 'react-icons/go';
import { useDisclosure } from '@mantine/hooks';
import { FaTrashRestore } from 'react-icons/fa';
import { useState } from 'react';
import { WorkspaceRestoreDeleteModal } from '../Modals/WorkspaceRestoreDeleteModal';
import { ListWorkSpaceQuery, PrivilegeGroup, PrivilegeName } from 'gql/graphql';
import { ApolloQueryResult } from '@apollo/client';
import { useNavigate } from 'react-router-dom';
import { workspaceManagementRoute } from '../workspace-management-routes';
import { FaTrash } from 'react-icons/fa';
import { findPermission } from 'Lib/Guards/RolePermission/helpler';

export default function WorkspaceActionsMenu({
  params,
  refetch,
  openAddEditModal,
  setEditableRowValues,
}: {
  params: GridRenderCellParams<any, any, any, GridTreeNodeWithRender>;
  refetch: () => Promise<ApolloQueryResult<ListWorkSpaceQuery>>;
  openAddEditModal: () => void;
  setEditableRowValues: (value: GridRenderCellParams<any, any, any, GridTreeNodeWithRender>) => void;
}) {
  const naviagte = useNavigate();
  const [restore, setRestore] = useState<boolean>(false);
  const [opened, { open, close }] = useDisclosure(false);
  const [moveDeletedToStash, setMovedeletedToStash] = useState<boolean>(false);

  return (
    <>
      <Menu>
        <Menu.Target>
          <Button
            data-testid='expose-button'
            onClick={(e) => e.stopPropagation()}
            className='bg-transparent hover:bg-transparent text-zinc-600 hover:text-zinc-600 w-full h-full'>
            <GoKebabHorizontal />
          </Button>
        </Menu.Target>
        {!params.row.deletedAt ? (
          <Menu.Dropdown>
            {findPermission(PrivilegeName.Update, PrivilegeGroup.Workspace) && (
              <Menu.Item
                data-testid='edit'
                onClick={() => {
                  openAddEditModal();
                  setEditableRowValues(params);
                }}>
                <div className='flex items-center gap-2 cursor-pointer font-semibold text-green-600'>
                  <MdOutlineModeEdit />
                  <span>Edit</span>
                </div>
              </Menu.Item>
            )}
            {findPermission(PrivilegeName.Delete, PrivilegeGroup.Workspace) && (
              <Menu.Item
                data-testid='delete'
                onClick={() => {
                  open();
                  setMovedeletedToStash(false);
                }}>
                <div className='flex items-center gap-2 cursor-pointer font-semibold text-red-500'>
                  <MdDelete />
                  <span>Delete</span>
                </div>
              </Menu.Item>
            )}

            {findPermission(PrivilegeName.Read, PrivilegeGroup.Membership) && (
              <Menu.Item
                data-testid='memberships'
                onClick={() => {
                  naviagte(workspaceManagementRoute.membershipList.fullPath(params.row.id));
                }}>
                <div className='flex items-center gap-2 cursor-pointer font-semibold '>
                  <MdPerson2 />
                  <span> Memberships</span>
                </div>
              </Menu.Item>
            )}
          </Menu.Dropdown>
        ) : (
          <Menu.Dropdown>
            <Menu.Item
              onClick={() => {
                open();
                setRestore(true);
              }}>
              <div className='flex items-center gap-2 cursor-pointer font-semibold text-green-600'>
                <FaTrashRestore />
                <span>Restore</span>
              </div>
            </Menu.Item>
            <Menu.Item
              onClick={() => {
                open();
                setRestore(false);
                setMovedeletedToStash(true);
              }}>
              <div className='flex items-center gap-2 cursor-pointer font-semibold text-red-600'>
                <FaTrash />
                <span>Delete Permanently</span>
              </div>
            </Menu.Item>
          </Menu.Dropdown>
        )}
      </Menu>

      <WorkspaceRestoreDeleteModal
        opened={opened}
        close={close}
        title={restore ? `Restore ${params.row.name} ?` : `Delete ${params.row.name} ?`}
        id={params.row.id}
        refetch={() => refetch()}
        moveDeletedToStash={moveDeletedToStash}
        restore={restore}
      />
    </>
  );
}
