import { ApolloQueryResult, useMutation } from '@apollo/client';
import { Button, Menu, Modal } from '@mantine/core';
import { MdDelete } from 'react-icons/md';
import { MdOutlineModeEdit } from 'react-icons/md';
import { useState } from 'react';
import { GridRenderCellParams, GridTreeNodeWithRender } from '@mui/x-data-grid';
import { GetPostListQuery, PrivilegeGroup, PrivilegeName } from 'gql/graphql';
import { useNavigate } from 'react-router-dom';
import { GoKebabHorizontal } from 'react-icons/go';
import { RiDraftLine } from 'react-icons/ri';
import { IoMdEye } from 'react-icons/io';
import { useDisclosure } from '@mantine/hooks';
import { MdCancel } from 'react-icons/md';
import { MdRestorePage } from 'react-icons/md';
import { UPDATE_POST_MUTATION } from 'graphql/post/update-post.mutation';
import { postManagementRoute } from '../posts-management-route';
import { DELETE_POST } from 'graphql/post/delete-post.mutation';
import { errorHandler } from 'Lib/errorHandler';
import { RESTORE_POST } from 'graphql/post/restore-post.mutation';
import { successMessageToast } from 'Lib/toastMessages';
import { findPermission } from 'Lib/Guards/RolePermission/helpler';

export default function EditPostDropdownMenu({
  params,
  refetch,
}: {
  params: GridRenderCellParams<any, any, any, GridTreeNodeWithRender>;
  refetch: () => Promise<ApolloQueryResult<GetPostListQuery>>;
}) {
  const navigation = useNavigate();
  const [restoreOption, setRestoreOption] = useState(false);
  const [opened, { open, close }] = useDisclosure(false);

  const [editPost, { loading: postUpdateLoading }] = useMutation(UPDATE_POST_MUTATION);

  const handleEditPost = () => {
    editPost({
      variables: {
        postId: params.id as string,
        updatePostInput: {
          title: params.row.title,
          content: params.row.content,
          published: params.row.published ? false : true,
        },
      },
      onCompleted: () => {
        refetch();
      },
      onError: (error) => {
        errorHandler({ error, showToast: true });
      },
    });
  };

  const [deletePost] = useMutation(DELETE_POST);

  const handleDeletePost = (permanentlyDelete: boolean) => {
    deletePost({
      variables: {
        postDeleteInput: {
          id: params.id as string,
          fromStash: permanentlyDelete,
        },
      },
      onCompleted: () => {
        refetch();
      },
      onError: (error) => {
        errorHandler({ error, showToast: true });
      },
    });
  };

  const [restorePost] = useMutation(RESTORE_POST);

  const handleRestorePost = () => {
    restorePost({
      variables: {
        postRestoreInput: {
          id: params.row.id,
        },
      },
      onCompleted: () => {
        refetch();
        successMessageToast('Post Restored Successfully');
      },
      onError: (error) => {
        errorHandler({ error, showToast: true });
      },
    });
  };

  return (
    <Menu>
      <Menu.Target>
        <Button
          onClick={(e) => e.stopPropagation()}
          loading={postUpdateLoading}
          className='bg-transparent hover:bg-transparent text-zinc-600 hover:text-zinc-600 w-full h-full'>
          <GoKebabHorizontal />
        </Button>
      </Menu.Target>
      {!params.row.deletedAt ? (
        <Menu.Dropdown>
          {findPermission(PrivilegeName.Update, PrivilegeGroup.Post) && (
            <Menu.Item
              onClick={() => {
                handleEditPost();
              }}>
              <div
                className={`flex items-center gap-2 cursor-pointer ${
                  params.row.published ? 'text-center text-orange-500' : 'text-center text-green-500'
                }`}>
                <RiDraftLine />
                <span className='font-semibold'>{params.row.published ? 'Draft' : 'Published'}</span>
              </div>
            </Menu.Item>
          )}

          {findPermission(PrivilegeName.Update, PrivilegeGroup.Post) && (
            <Menu.Item onClick={() => navigation(postManagementRoute.editPost.fullPath(params.id))}>
              <div className='flex items-center gap-2 cursor-pointer'>
                <MdOutlineModeEdit />
                <span className='font-semibold'>Edit</span>
              </div>
            </Menu.Item>
          )}

          {findPermission(PrivilegeName.Delete, PrivilegeGroup.Post) && (
            <Menu.Item onClick={() => handleDeletePost(false)}>
              <div className='flex items-center gap-2 cursor-pointer text-red-500'>
                <MdDelete />
                <span className='font-semibold'>Delete</span>
              </div>
            </Menu.Item>
          )}

          {findPermission(PrivilegeName.Read, PrivilegeGroup.Post) && (
            <Menu.Item onClick={() => navigation(postManagementRoute.viewPost.fullPath(params.id))}>
              <div className='flex items-center gap-2 cursor-pointer text-zinc-500'>
                <IoMdEye />
                <span className='font-semibold'>View</span>
              </div>
            </Menu.Item>
          )}
        </Menu.Dropdown>
      ) : (
        <Menu.Dropdown>
          <Menu.Item
            onClick={(e) => {
              e.stopPropagation();
              setRestoreOption(false);
              open();
            }}>
            <div className='flex items-center gap-2 cursor-pointer text-red-500'>
              <MdDelete />
              <span className='font-semibold'>Delete</span>
            </div>
          </Menu.Item>
          <Menu.Item
            onClick={(e) => {
              e.stopPropagation();
              setRestoreOption(true);
              open();
            }}>
            <div className='flex items-center gap-2 cursor-pointer text-green-500'>
              <MdRestorePage />
              <span className='font-semibold'>Restore</span>
            </div>
          </Menu.Item>
        </Menu.Dropdown>
      )}
      <Modal
        opened={opened}
        onClose={close}
        title='Are you sure?'
        centered>
        <p className='text-zinc-500 py-0'>This post will be {restoreOption ? 'restored' : 'permanently deleted'}.</p>
        <div className='flex gap-4'>
          <Button
            className={`py-0 px-4 my-2 mx-auto flex items-center gap-2 cursor-pointer hover:text-white ${
              restoreOption
                ? 'text-green-500 hover:bg-green-400 border-green-400 bg-green-200'
                : 'text-red-500 hover:bg-red-400 border-red-400 bg-red-200'
            }`}
            onClick={(e) => {
              e.stopPropagation();
              if (restoreOption) {
                handleRestorePost();
              } else {
                handleDeletePost(true);
              }
            }}>
            {restoreOption ? <MdRestorePage /> : <MdDelete />}
            <span className='ml-2'>{restoreOption ? 'Restore' : 'Delete'}</span>
          </Button>
          <Button
            className='py-0 px-4 my-2 mx-auto flex items-center gap-2 cursor-pointer text-orange-500 hover:bg-orange-400 hover:text-white border-orange-400 bg-orange-200'
            onClick={close}>
            <MdCancel />
            <span className='ml-2'>Cancel</span>
          </Button>
        </div>
      </Modal>
    </Menu>
  );
}
