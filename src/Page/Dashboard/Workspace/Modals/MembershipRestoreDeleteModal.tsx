import { useMutation } from '@apollo/client';
import { Button, Modal } from '@mantine/core';
import { DELETE_MEMBERSHIP } from 'graphql/workspace/membership/delete-membership.mutation';
import { RESTORE_MEMBERSHIP } from 'graphql/workspace/membership/restore-membership.mutation';
import { errorHandler } from 'Lib/errorHandler';
import { successMessageToast } from 'Lib/toastMessages';

export const MembershipRestoreDeleteModal = ({
  id,
  title,
  opened,
  moveDeletedToStash,
  restore,
  handleRefetch,
  close,
}: {
  id: string;
  title: string;
  opened: boolean;
  moveDeletedToStash: boolean;
  restore: boolean;
  close: () => void;
  handleRefetch: () => void;
}) => {
  const [deleteWorkspaceMutation] = useMutation(DELETE_MEMBERSHIP);
  const [restoreWorkspaceMutation] = useMutation(RESTORE_MEMBERSHIP);

  const handleDeleteWorkspace = () => {
    deleteWorkspaceMutation({
      variables: {
        membershipDeleteInput: {
          fromStash: moveDeletedToStash,
          id,
        },
      },
      onCompleted: async () => {
        successMessageToast('Membership removed successfully');
        handleRefetch();
        close();
      },
      onError: (error) => {
        errorHandler({ error, showToast: true });
      },
    });
  };

  const handleRestoreWorkspace = () => {
    restoreWorkspaceMutation({
      variables: { membershipDeleteInput: { id } },
      onCompleted: () => {
        successMessageToast('Membership restored successfully');
        handleRefetch();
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
      title={restore ? `Restore ${title}` : `Remove ${title}`}>
      {restore ? (
        <p className='text-zinc-500 m-0 text-sm'>
          {`Are you sure you want to restore ${title} membership?`}
        </p>
      ) : (
        <p className='text-zinc-500 m-0 text-sm'>
          {moveDeletedToStash
            ? `${title} membership will be permanently removed and cannot be recovered.`
            : `${title} membership will be moved to stashed membership.`}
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
          onClick={() => {
            restore ? handleRestoreWorkspace() : handleDeleteWorkspace();
          }}>
          {restore ? 'Restore' : 'Remove'}
        </Button>
      </div>
    </Modal>
  );
};
