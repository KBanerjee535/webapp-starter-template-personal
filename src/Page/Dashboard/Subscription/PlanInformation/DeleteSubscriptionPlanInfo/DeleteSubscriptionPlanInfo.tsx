import { RxCross2 } from 'react-icons/rx';
import { useMutation } from '@apollo/client';
import { Button, Modal } from '@mantine/core';
import { useAppSelector } from 'Lib/Store/hooks';
import { successMessageToast } from 'Lib/toastMessages';
import { DELETE_SUBSCRIPTION_PLAN_INFO } from 'graphql/subscription/planInfo/delete-subscription-plan-info.mutation';

export default function DeleteSubscriptionInfoPlan({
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
  const [deleteSubscriptionAction] = useMutation(DELETE_SUBSCRIPTION_PLAN_INFO);
  const filter = useAppSelector((state) => state.subscriptionInfo.subscriptionPlanInfoFilter);

  const handleSubscriptionDelete = () => {
    deleteSubscriptionAction({
      variables: { deletePlanInfoInput: { fromStash: filter.fromStash, id } },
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
        }  delete this subscription information?`}</div>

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
