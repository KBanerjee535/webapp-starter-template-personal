import { useEffect } from 'react';
import { RxCross2 } from 'react-icons/rx';
import { useForm } from 'react-hook-form';
import { errorHandler } from 'Lib/errorHandler';
import { CurrentUserWorkspace, ListWorkSpaceQuery } from 'gql/graphql';
import { AddEditWorkspaceForm } from '../Types/types';
import { zodResolver } from '@hookform/resolvers/zod';
import { successMessageToast } from 'Lib/toastMessages';
import { Button, Modal, TextInput } from '@mantine/core';
import { workspaceSchema } from 'validators/workspaceSchema';
import { ApolloQueryResult, useMutation } from '@apollo/client';
import { useAppDispatch, useAppSelector } from 'Lib/Store/hooks';
import { UPDATE_WORKSPACE } from 'graphql/workspace/update-workspace.mutation';
import { CREATE_WORKSPACE } from 'graphql/workspace/create-workspace.mutation';
import { GridRenderCellParams, GridTreeNodeWithRender } from '@mui/x-data-grid';
import { addworkspace, setCurrentWorkSpace, updateWorkspace } from 'Lib/Store/Workspace/workspace.slice';
import { getCurentUserLogin } from 'Page/Auth/Login/currentUserHelper';

export default function WorkspaceAddEditModal({
  opened,
  close,
  refetch,
  editableRowValues,
}: {
  opened: boolean;
  close: () => void;
  refetch: () => Promise<ApolloQueryResult<ListWorkSpaceQuery>>;
  editableRowValues: null | GridRenderCellParams<any, any, any, GridTreeNodeWithRender>;
}) {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<AddEditWorkspaceForm>({
    resolver: zodResolver(workspaceSchema),
    defaultValues: {
      name: editableRowValues?.row.name,
    },
  });
  const dispatch = useAppDispatch();
  const currentWorkSpaceId = useAppSelector((state) => state?.workspace?.currentWorkspace?.id);
  const [createWorkspace, { loading: createWorkspaceMutationLoading }] = useMutation(CREATE_WORKSPACE);
  const [updateWorkspaceMutation, { loading: updateWorkspaceMutationLoading }] = useMutation(UPDATE_WORKSPACE);

  const handleWorkspaceCreation = (formData: AddEditWorkspaceForm) => {
    editableRowValues
      ? updateWorkspaceMutation({
          variables: {
            updateWorkspaceInput: {
              id: editableRowValues.row.id,
              name: formData.name,
            },
          },
          onCompleted: async (d) => {
            dispatch(
              updateWorkspace({
                id: d.updateWorkspace.id,
                name: formData.name,
              } as CurrentUserWorkspace)
            );
            if (currentWorkSpaceId === d.updateWorkspace.id) {
              dispatch(
                setCurrentWorkSpace({
                  name: formData.name,
                  id: d.updateWorkspace.id,
                } as CurrentUserWorkspace)
              );
            }
            successMessageToast('Workspace updated successfully');
            await getCurentUserLogin();
            close();
            refetch();
          },
          onError: (error) => {
            errorHandler({ error, showToast: true });
          },
        })
      : createWorkspace({
          variables: {
            createWorkspaceInput: { name: formData.name },
          },
          onCompleted: async (data) => {
            reset();
            successMessageToast('Workspace created successfully');
            close();
            refetch();
            dispatch(
              addworkspace({
                id: data.createWorkspace.id,
                name: formData.name,
              } as CurrentUserWorkspace)
            );
            await getCurentUserLogin();
          },
          onError: (error) => {
            errorHandler({ error, showToast: true });
          },
        });
  };

  useEffect(() => {
    editableRowValues ? reset({ name: editableRowValues.row.name }) : reset({ name: '' });
  }, [editableRowValues]);

  return (
    <Modal
      opened={opened}
      onClose={() => {
        close();
        reset();
      }}
      title={editableRowValues ? 'Update Workspace' : 'Create Workspace'}
      transitionProps={{
        transition: 'fade',
        duration: 30,
        timingFunction: 'linear',
      }}
      closeButtonProps={{
        icon: <RxCross2 size={20} />,
      }}
      overlayProps={{
        backgroundOpacity: 0.55,
        blur: 3,
      }}>
      <form
        onSubmit={handleSubmit(handleWorkspaceCreation)}
        className='flex justify-center flex-col gap-4 '>
        <TextInput
          data-testid="name"
          label='Name'
          placeholder='Enter the name of your new workspace'
          error={errors.name?.message}
          {...register('name', {
            onChange: (e) => (e.target.value = e.target.value.trimStart()),
          })}
        />

        <Button
          data-testid="create-workspace"
          type='submit'
          variant='filled'
          disabled={!!Object.values(errors).length}
          className='ms-auto'
          loading={createWorkspaceMutationLoading || updateWorkspaceMutationLoading}
          loaderProps={{ type: 'dots' }}>
          {editableRowValues ? 'Update' : 'Create'}
        </Button>
      </form>
    </Modal>
  );
}
