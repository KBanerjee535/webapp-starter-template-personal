import { useMutation } from '@apollo/client';
import { Button, Modal } from '@mantine/core';
import { DELETE_SUBSCRIPTION_PLAN } from 'graphql/subscription/delete-subscription-plan.mutation';
import { useAppSelector } from 'Lib/Store/hooks';
import { successMessageToast } from 'Lib/toastMessages';
import { RxCross2 } from 'react-icons/rx';

export default function DeleteSubscriptionPlan({
  opened,
  close,
  id,
  onComplete,
}: {
  opened: boolean;
  close: () => void;
  id: string;
  onComplete: () => void;
}) {
  const [deleteSubscriptionAction] = useMutation(DELETE_SUBSCRIPTION_PLAN);
  const filter = useAppSelector((state) => state.subscription.subscriptionPlanFilter);

  const handleSubscriptionDelete = () => {
    deleteSubscriptionAction({
      variables: { deletePlanInput: { fromStash: filter.fromStash, id } },
      onCompleted: () => {
        onComplete();
        successMessageToast('Subscription plan deleted successfully!');
      },
    });
  };

  return (
    <Modal
      opened={opened}
      onClose={close}
      title='Delete Subscription'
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
        <div className='mb-6 text-gray-700'>{`Are you sure you want to ${
          filter.fromStash ? 'permanently' : ''
        }  delete this subscription?`}</div>

        <div className='flex w-full gap-2'>
          <Button
            fullWidth
            onClick={close}
            variant='outline'>
            Cancel
          </Button>
          <Button
            onClick={handleSubscriptionDelete}
            fullWidth
            color='red'>
            Delete Plan
          </Button>
        </div>
      </div>
    </Modal>
  );
}
