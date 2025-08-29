import { Text, Button, Modal } from '@mantine/core';
import { RxCross2 } from 'react-icons/rx';

interface DeleteRoleModalProps {
  opened: boolean;
  close: () => void;
  loading: boolean;
  onDelete: () => void;
}

export default function UnassignUserModal({ opened, close, onDelete, loading }: DeleteRoleModalProps) {
  return (
    <Modal
      opened={opened}
      onClose={close}
      title='Unassign User'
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
        <Text className='mb-6 text-gray-700'>Are you sure you want to unassign user? This action cannot be undone.</Text>
        <div className='flex w-full gap-2'>
          <Button
            fullWidth
            variant='outline'
            onClick={() => close()}>
            Cancel
          </Button>
          <Button
            fullWidth
            color='red'
            loading={loading}
            onClick={onDelete}>
            Unassign User
          </Button>
        </div>
      </div>
    </Modal>
  );
}
