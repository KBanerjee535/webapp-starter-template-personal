import { Button, Menu } from '@mantine/core';
import { MdDelete } from 'react-icons/md';
import { GridRenderCellParams, GridTreeNodeWithRender } from '@mui/x-data-grid';
import { GoKebabHorizontal } from 'react-icons/go';
import { useDisclosure } from '@mantine/hooks';
import { FaTrashRestore } from 'react-icons/fa';
import { FaTrash } from 'react-icons/fa';
import { MembershipRestoreDeleteModal } from '../Modals/MembershipRestoreDeleteModal';
import { useState } from 'react';
import { findPermission } from 'Lib/Guards/RolePermission/helpler';
import { PrivilegeGroup, PrivilegeName } from 'gql/graphql';

export default function MembershipActionMenu({
  params,
  fromStash,
  handleRefetch,
}: {
  params: GridRenderCellParams<any, any, any, GridTreeNodeWithRender>;
  fromStash: boolean;
  handleRefetch: () => void;
}) {
  const [restore, setRestore] = useState<boolean>(false);
  const [opened, { open, close }] = useDisclosure(false);
  const [moveDeletedToStash, setMovedeletedToStash] = useState<boolean>(false);

  return (
    <>
      <Menu>
        <Menu.Target>
          <Button
            onClick={(e) => e.stopPropagation()}
            className='bg-transparent hover:bg-transparent text-zinc-600 hover:text-zinc-600 w-full h-full'>
            <GoKebabHorizontal />
          </Button>
        </Menu.Target>
        {!fromStash ? (
          <Menu.Dropdown>
            {findPermission(PrivilegeName.Delete, PrivilegeGroup.Membership) && (
              <Menu.Item
                onClick={() => {
                  open();
                  setMovedeletedToStash(false);
                }}>
                <div className='flex items-center gap-2 cursor-pointer font-semibold text-red-500'>
                  <MdDelete />
                  <span>Remove Memberships</span>
                </div>
              </Menu.Item>
            )}
          </Menu.Dropdown>
        ) : (
          <Menu.Dropdown>
            {findPermission(PrivilegeName.Update, PrivilegeGroup.Membership) && (
              <Menu.Item
                onClick={() => {
                  open();
                  setRestore(true);
                }}>
                <div className='flex items-center gap-2 cursor-pointer font-semibold text-green-600'>
                  <FaTrashRestore />
                  <span>Restore Membership</span>
                </div>
              </Menu.Item>
            )}

            {findPermission(PrivilegeName.Delete, PrivilegeGroup.Membership) && (
              <Menu.Item
                onClick={() => {
                  open();
                  setRestore(false);
                  setMovedeletedToStash(true);
                }}>
                <div className='flex items-center gap-2 cursor-pointer font-semibold text-red-600'>
                  <FaTrash />
                  <span>Remove Membership Permanently</span>
                </div>
              </Menu.Item>
            )}
          </Menu.Dropdown>
        )}
      </Menu>

      <MembershipRestoreDeleteModal
        restore={restore}
        opened={opened}
        id={params.row.id}
        title={params.row.name}
        close={() => close()}
        moveDeletedToStash={moveDeletedToStash}
        handleRefetch={() => handleRefetch()}
      />
    </>
  );
}
