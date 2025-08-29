import { GridRenderCellParams, GridTreeNodeWithRender } from '@mui/x-data-grid';
import { ApolloQueryResult, useMutation } from '@apollo/client';
import { ListFolderQuery, PrivilegeName, PrivilegeGroup, GetFolderQuery } from 'gql/graphql';
import { Button, Menu, Modal } from '@mantine/core';
import { GoKebabHorizontal } from 'react-icons/go';
import { MdDelete } from 'react-icons/md';
import { IoMdEye } from 'react-icons/io';
import { MdCancel } from 'react-icons/md';
import { useDisclosure } from '@mantine/hooks';

import { DELETE_FOLDER_MUTATION } from 'graphql/folder/delete-folder.mutation';
import { findPermission } from 'Lib/Guards/RolePermission/helpler';
import { errorHandler } from 'Lib/errorHandler';
import { useNavigate } from 'react-router-dom';
import { mediaManagementRoute } from '../media-management-route';

export default function FolderActionDropdownMenu({
  params,
  refetch,
}: {
  params: GridRenderCellParams<any, any, any, GridTreeNodeWithRender>;
  refetch: () => Promise<ApolloQueryResult<ListFolderQuery | GetFolderQuery>>;
}) {
  const [deleteFolder] = useMutation(DELETE_FOLDER_MUTATION);
  const [opened, { open, close }] = useDisclosure(false);

  const navigate = useNavigate();

  return (
    <Menu>
      <Menu.Target>
        {!params.row.deletedAt ? (
          <Button
            onClick={(e) => e.stopPropagation()}
            className='bg-transparent hover:bg-transparent text-zinc-600 hover:text-zinc-600 w-full h-full'>
            <GoKebabHorizontal />
          </Button>
        ) : (
          <div
            onClick={(e) => e.stopPropagation()}
            role='presentation'>
            <Modal
              opened={opened}
              onClose={close}
              title='Are you sure?'
              centered>
              <p className='text-zinc-500 py-0'>This folder will be permanently deleted.</p>
              <div className='flex gap-4'>
                <Button
                  color='red'
                  className='py-0 px-4 my-2 mx-auto flex items-center gap-2'
                  onClick={(e) => {
                    e.stopPropagation();
                    deleteFolder({
                      variables: {
                        folderDeleteInput: {
                          id: params.row.id,
                          fromStash: true,
                        },
                      },
                      onCompleted: () => {
                        refetch();
                      },
                      onError: (error) => {
                        errorHandler({ error, showToast: true });
                      },
                    });
                  }}>
                  <MdDelete />
                  <span className='ml-2'>Delete</span>
                </Button>
                <Button
                  color='green'
                  className='py-0 px-4 my-2 mx-auto flex items-center gap-2'
                  onClick={close}>
                  <MdCancel />
                  <span className='ml-2'>Cancel</span>
                </Button>
              </div>
            </Modal>

            <Button
              onClick={open}
              className='bg-transparent hover:bg-red-500 text-red-500'>
              <MdDelete />
            </Button>
          </div>
        )}
      </Menu.Target>
      {!params.row.deletedAt && (
        <Menu.Dropdown>
          <Menu.Item
            disabled={!findPermission(PrivilegeName.Delete, PrivilegeGroup.Media)}
            onClick={() =>
              deleteFolder({
                variables: {
                  folderDeleteInput: {
                    id: params.row.id,
                    fromStash: false,
                  },
                },
                onCompleted: () => {
                  refetch();
                },
                onError: (error) => {
                  errorHandler({ error, showToast: true });
                },
              })
            }>
            <div className='flex items-center gap-2 cursor-pointer text-red-500'>
              <MdDelete />
              <span
                data-testid='delete'
                className='font-semibold'>
                Delete
              </span>
            </div>
          </Menu.Item>
          <Menu.Item
            disabled={!findPermission(PrivilegeName.Read, PrivilegeGroup.Media)}
            onClick={() => {
              navigate(mediaManagementRoute.viewFolder.fullPath(params.row.id));
              close();
            }}>
            <div className='flex items-center gap-2 cursor-pointer text-zinc-800'>
              <IoMdEye />
              <span className='font-semibold'>View</span>
            </div>
          </Menu.Item>
        </Menu.Dropdown>
      )}
    </Menu>
  );
}
