import { useMutation } from '@apollo/client';
import { Button, Modal } from '@mantine/core';
import { DELETE_WORKSPACE } from 'graphql/workspace/delete-workspace.mutation';
import { RESTORE_WORKSPACE } from 'graphql/workspace/restore-workspace.mutation';
import { errorHandler } from 'Lib/errorHandler';
import { useAppDispatch } from 'Lib/Store/hooks';
import { deleteWorkspace } from 'Lib/Store/Workspace/workspace.slice';
import { successMessageToast } from 'Lib/toastMessages';
import { getCurentUserLogin } from 'Page/Auth/Login/currentUserHelper';

interface WorkspaceRestoreDeleteModalInterface {
  opened: boolean;
  close: () => void;
  title: string;
  id: string;
  refetch: () => void;
  moveDeletedToStash: boolean;
  restore?: boolean;
}

export const WorkspaceRestoreDeleteModal = ({
  opened,
  title,
  close,
  id,
  refetch,
  moveDeletedToStash,
  restore,
}: WorkspaceRestoreDeleteModalInterface) => {
  const dispatch = useAppDispatch();
  const [deleteWorkspaceMutation] = useMutation(DELETE_WORKSPACE);
  const [restoreWorkspaceMutation] = useMutation(RESTORE_WORKSPACE);

  const handleDeleteWorkspace = () => {
    deleteWorkspaceMutation({
      variables: {
        deleteWorkspaceInput: {
          fromStash: moveDeletedToStash,
          id,
        },
      },
      onCompleted: async () => {
        if (!moveDeletedToStash) {
          dispatch(deleteWorkspace({ workspaceId: id }));
        }
        successMessageToast('Workspace deleted successfully');
        await getCurentUserLogin();
        refetch();
        close();
      },
      onError: (error) => {
        errorHandler({ error, showToast: true });
      },
    });
  };

  const handleRestoreWorkspace = () => {
    restoreWorkspaceMutation({
      variables: { restoreWorkspaceInput: { id } },
      onCompleted: async () => {
        successMessageToast('Workspace restored successfully');
        await getCurentUserLogin();
        refetch();
        close();
      },
      onError: (error) => {
        errorHandler({ error, showToast: true });
      },
    });
  };

  return (
    <Modal
      opened={opened}
      onClose={close}
      title={title}>
      {restore ? (
        'Are you sure you want to restore this workspace?'
      ) : (
        <p className='text-zinc-500 m-0 text-sm'>
          {moveDeletedToStash
            ? ' This workspace will be permanently deleted and cannot be recovered.'
            : ' This workspace will be moved to stashed workspaces.'}
        </p>
      )}
      <div className='flex gap-6 justify-center items-center mt-4 '>
        <Button
          fullWidth
          variant='outline'
          onClick={close}>
          cancel
        </Button>
        <Button
          fullWidth
          color={restore ? 'green' : 'red'}
          variant='filled'
          onClick={(e) => {
            e.stopPropagation();
            restore ? handleRestoreWorkspace() : handleDeleteWorkspace();
          }}>
          {restore ? 'Restore' : 'Delete'}
        </Button>
      </div>
    </Modal>
  );
};
