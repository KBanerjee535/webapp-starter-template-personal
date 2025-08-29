import { Text, Button, Modal } from '@mantine/core';
import { RxCross2 } from 'react-icons/rx';

interface DeleteRoleModalProps {
  isOpenModal: boolean;
  onCancelModal: () => void;
  roleId: string | null;
  onDelete: (roleId: string) => void;
}

export default function DeleteRoleModal({
  isOpenModal,
  onCancelModal,
  roleId,
  onDelete,
}: Readonly<DeleteRoleModalProps>) {
  const handleDeleteClick = () => {
    if (roleId) {
      onDelete(roleId);
    }
  };

  return (
    <Modal
      opened={isOpenModal}
      onClose={onCancelModal}
      title='Delete Role'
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
      <div>
        <Text className='mb-6 text-gray-700'>
          Are you sure you want to delete this role? This action cannot be
          undone.
        </Text>

        <div className='flex w-full gap-2'>
          <Button
            data-testid='cancel-delete'
            fullWidth
            variant='outline'
            onClick={onCancelModal}>
            Cancel
          </Button>
          <Button
            data-testid='delete-role'
            fullWidth
            color='red'
            onClick={handleDeleteClick}>
            Delete Role
          </Button>
        </div>
      </div>
    </Modal>
  );
}
