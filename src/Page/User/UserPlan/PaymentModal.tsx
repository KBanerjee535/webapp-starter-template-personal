import { useMutation } from '@apollo/client';
import { Button, Modal, Select } from '@mantine/core';
import { PaymentGateway, PaymentInfoResponse } from 'gql/graphql';
import { PURCHASE_SUBSCRIPTION_PLAN } from 'graphql/subscription/purchase-subscripton.mutation';
import { appEnv } from 'Lib/appConfig';
import { errorHandler } from 'Lib/errorHandler';
import { successMessageToast } from 'Lib/toastMessages';
import { RazorpayOrderOptions, useRazorpay } from 'react-razorpay';
import { CurrencyCode } from 'react-razorpay/dist/constants/currency';

function InfoRow({ label, value }: { label: string; value: string }) {
  return (
    <div className='flex justify-between text-sm text-gray-600'>
      <span className='font-medium'>{label}:</span>
      <span>{value}</span>
    </div>
  );
}

export default function PaymentModal({
  refetch,
  opened,
  close,
  planId,
  purchaseInfoData,
}: {
  refetch: () => void;
  opened: boolean;
  close: () => void;
  purchaseInfoData: PaymentInfoResponse;
  planId: string;
}) {
  const { Razorpay } = useRazorpay();
  const [purchaseSubscriptionAction] = useMutation(PURCHASE_SUBSCRIPTION_PLAN, {
    onError: (error) => errorHandler({ error, showToast: true }),
  });

  const handleSubmit = (e: { preventDefault: () => void; currentTarget: HTMLFormElement | undefined }) => {
    e.preventDefault();
    const paymentGatewayName = new FormData(e.currentTarget).get('paymentGateway') as PaymentGateway;
    purchaseSubscriptionAction({
      variables: {
        purchasePlanInput: {
          planId,
          paymentGateway: paymentGatewayName,
          amount: purchaseInfoData.totalAmountToPay as number,
          currency: purchaseInfoData.currency as string,
          duration: purchaseInfoData.duration,
        },
      },
      onCompleted: (d) => {
        close();
        successMessageToast(d.purchaseSubscriptionPlan.message);

        const options: RazorpayOrderOptions = {
          name: 'neststarter',
          key: appEnv.VITE_RAZORPAY_KEY,
          amount: d.purchaseSubscriptionPlan.amount as number,
          currency: d.purchaseSubscriptionPlan.currency as CurrencyCode,
          order_id: d.purchaseSubscriptionPlan.transactionId as string,
          prefill: {
            name: d?.purchaseSubscriptionPlan?.prefill?.name,
            contact: '+917735433190',
          },
          readonly: { contact: true },
        };
        d.purchaseSubscriptionPlan.transactionId && new Razorpay(options).open();
      },
    });
  };

  return (
    <Modal
      opened={opened}
      title={'Plan Information'}
      onClose={close}>
      <div className='mx-auto space-y-4 p-4 border border-gray-200 rounded-lg'>
        <h2 className='text-lg font-bold text-gray-800'>{purchaseInfoData?.planName} Plan</h2>
        <div className='space-y-2'>
          <InfoRow
            label='Duration'
            value={`${purchaseInfoData?.duration} days`}
          />
          {purchaseInfoData?.currentActivePlanId && (
            <InfoRow
              label='Amount remaining from current plan'
              value={`${purchaseInfoData?.currency as string} ${purchaseInfoData?.currentSubscriptionRemainingAmount}`}
            />
          )}

          <InfoRow
            label='New Subscription Amount'
            value={`${purchaseInfoData?.currency as string} ${purchaseInfoData?.newSubscriptionAmount}`}
          />

          <br />

          <InfoRow
            label='Total Amount to Pay'
            value={`${purchaseInfoData?.currency as string} ${purchaseInfoData?.totalAmountToPay ? purchaseInfoData?.totalAmountToPay : '0'}`}
          />

          <div></div>

          {purchaseInfoData?.extendedDays !== null && (
            <InfoRow
              label='Extended Days'
              value={String(purchaseInfoData?.extendedDays)}
            />
          )}
        </div>
      </div>

      <div className='mx-auto space-y-4 p-4 text-red-600 rounded-lg mt-4 text-xs'>
        NOTE:
        <ol>
          <li>1.Billing date is 6th of every month.</li>
          <li>2.The amount is non-refundable.</li>
        </ol>
      </div>

      {purchaseInfoData?.totalAmountToPay ? (
        <form onSubmit={(e) => handleSubmit(e)}>
          <div className=' flex flex-col gap-4 mt-6'>
            <Select
              name='paymentGateway'
              label='Pick your payment gateway'
              placeholder='Pick value'
              data={Object.values(PaymentGateway)}
            />
            <Button
              type='submit'
              className=' '>
              Proceed
            </Button>
          </div>
        </form>
      ) : (
        <Button
          className='mt-8'
          onClick={() => {
            purchaseSubscriptionAction({
              variables: {
                purchasePlanInput: {
                  planId,
                  duration: purchaseInfoData.duration,
                },
              },
              onCompleted: (d) => {
                refetch();
                close();
                successMessageToast(d.purchaseSubscriptionPlan.message);
              },
            });
          }}>
          Activate Plan
        </Button>
      )}
    </Modal>
  );
}
