import { ApolloQueryResult, useMutation } from '@apollo/client';
import { Button, Menu, Modal } from '@mantine/core';
import { GridRenderCellParams, GridTreeNodeWithRender } from '@mui/x-data-grid';
import { ListMediaQuery, PrivilegeGroup, PrivilegeName } from 'gql/graphql';
import { GoKebabHorizontal } from 'react-icons/go';
import { MdDelete } from 'react-icons/md';
import { IoMdEye } from 'react-icons/io';
import { useDisclosure } from '@mantine/hooks';
import { MdCancel } from 'react-icons/md';

import { DELETE_MEDIA_MUTATION } from 'graphql/media/delete-media.mutation';
import { errorHandler } from 'Lib/errorHandler';
import MediaDetailsModal from '../MediaDetailsModal/MediaDetailsModal';
import { useAppDispatch, useAppSelector } from 'Lib/Store/hooks';
import { RootState } from 'Lib/Store/Store';
import { setParamsId } from 'Lib/Store/SelectMediaId/SelectMediaId.Slice';
import { findPermission } from 'Lib/Guards/RolePermission/helpler';

export default function MediaActionDropdownMenu({
  params,
  refetch,
  setMediaFileData,
  openEditMediaModal,
  openedMediaDetails,
  openMediaDetailsModal,
  closeMediaDetails,
}: {
  params: GridRenderCellParams<any, any, any, GridTreeNodeWithRender>;
  refetch: () => Promise<ApolloQueryResult<ListMediaQuery>>;
  setMediaFileData: (data: any) => void;
  openEditMediaModal: () => void;
  openedMediaDetails: boolean;
  openMediaDetailsModal: () => void;
  closeMediaDetails: () => void;
}) {
  const [deleteMedia] = useMutation(DELETE_MEDIA_MUTATION);
  const [opened, { open, close }] = useDisclosure(false);

  const dispatch = useAppDispatch();

  const selectedMediaId = useAppSelector((state: RootState) => state.selectMediaId.paramsId);

  return (
    <Menu>
      <Menu.Target>
        {!params.row.deletedAt ? (
          <Button
            data-testid='expose-menu'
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
              <p className='text-zinc-500 py-0'>This post will be permanently deleted.</p>
              <div className='flex gap-4'>
                <Button
                  className='py-0 px-4 my-2 mx-auto flex items-center gap-2 cursor-pointer text-red-500 hover:bg-red-400 hover:text-white border-red-400 bg-red-200'
                  onClick={(e) => {
                    e.stopPropagation();
                    deleteMedia({
                      variables: {
                        fileDeleteInput: {
                          id: selectedMediaId as string,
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
                  className='py-0 px-4 my-2 mx-auto flex items-center gap-2 cursor-pointer text-green-500 bg-transparent hover:bg-green-400 hover:text-white border-green-400 '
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
          {findPermission(PrivilegeName.Delete, PrivilegeGroup.Media) && (
            <Menu.Item
              data-testid='delete'
              onClick={() =>
                deleteMedia({
                  variables: {
                    fileDeleteInput: {
                      id: selectedMediaId as string,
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
          )}

          {findPermission(PrivilegeName.Read, PrivilegeGroup.Media) && (
            <Menu.Item
              data-testid='view'
              onClick={() => {
                openMediaDetailsModal();
                dispatch(setParamsId(params.id as string));
              }}>
              <div className='flex items-center gap-2 cursor-pointer text-zinc-800'>
                <IoMdEye />
                <span className='font-semibold'>View</span>
              </div>
            </Menu.Item>
          )}
        </Menu.Dropdown>
      )}
      {selectedMediaId && (
        <MediaDetailsModal
          opened={openedMediaDetails}
          close={() => closeMediaDetails()}
          setMediaFileData={setMediaFileData}
          openEditMediaModal={() => openEditMediaModal()}
        />
      )}
    </Menu>
  );
}
