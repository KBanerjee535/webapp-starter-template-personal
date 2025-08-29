import { useLazyQuery, useMutation, useQuery } from '@apollo/client';
import { Button, Modal, Textarea, TextInput } from '@mantine/core';
import { SUBSCRIPTION_PLAN_INFO } from 'graphql/subscription/planInfo/get-subscription-plan-info.query';
import { SUBSCRIPTION_PLAN_LIST } from 'graphql/subscription/subscription-plan-list.query';
import { errorHandler } from 'Lib/errorHandler';
import { FaRegCheckCircle, FaRegTimesCircle } from 'react-icons/fa';
import { useState, useEffect } from 'react';
import { Order, PaymentInfoResponse, PlanInfoResponse, SubscriptionPlanOrderByField, SubscriptionPlanType } from 'gql/graphql';
import './userSubscriptionPlan.scoped.scss';
import ShowTooltip from 'Components/ShowTooltip/ShowTooltip';
import { useDisclosure } from '@mantine/hooks';
import { successMessageToast } from 'Lib/toastMessages';
import { socket } from 'socket';
import { appStore } from 'Lib/appStore';
import { CREATE_FEEDBACK } from 'graphql/subscription/create-feedback.mutation';
import { PLAN_INFO } from 'graphql/subscription/plan-info.query';
import PaymentModal from './PaymentModal';
import { getCurentUserLogin } from 'Page/Auth/Login/currentUserHelper';

type responseInfo = {
  planId: string;
  data: PlanInfoResponse[];
};

enum currencyType {
  USD = 'USD',
}

export default function UserSubscriptionPlan() {
  const [planInfo, setPlanInfo] = useState<responseInfo[]>([]);
  const [planId, setPlanId] = useState<string>('');
  const [opened, { open, close }] = useDisclosure(false);
  const [feedbackModal, { open: feedbackModalOpen, close: feedbackModalClose }] = useDisclosure(false);

  const { data, refetch } = useQuery(SUBSCRIPTION_PLAN_LIST, {
    variables: { listSubscriptionPlanInput: { orderByField: SubscriptionPlanOrderByField.Price, orderBy: Order.Asc } },
    onError: (error) => errorHandler({ error, showToast: true }),
  });

  const [purchaseInfoAction, { data: purchaseInfoData }] = useLazyQuery(PLAN_INFO, {
    onError: (error) => errorHandler({ error, showToast: true }),
  });

  const [FeedbackFormAction] = useMutation(CREATE_FEEDBACK, {
    onCompleted: () => {
      successMessageToast('feedback taken successfully');
      feedbackModalClose();
      refetch();
    },
    onError: (error) => errorHandler({ error, showToast: true }),
  });

  const [getSubscriptionPlanInfo] = useLazyQuery(SUBSCRIPTION_PLAN_INFO, {
    onCompleted: (d) => {
      if (d.listPlanInfo.planInfoList[0].id)
        setPlanInfo((prev) => [...prev, { planId: d.listPlanInfo.planInfoList[0].planId, data: d.listPlanInfo.planInfoList }]);
    },
    onError: (error) => errorHandler({ error, showToast: true }),
  });

  useEffect(() => {
    const fetchSubscriptionPlanInfo = async () => {
      if (data?.listSubscriptionPlan?.subscriptionPlans?.length) {
        for (const plan of data.listSubscriptionPlan.subscriptionPlans) {
          await getSubscriptionPlanInfo({ variables: { listPlanInfoInput: { planId: plan.id } } });
        }
      }
    };
    fetchSubscriptionPlanInfo();
  }, [data]);

  useEffect(() => {
    socket.connect();
    socket.emit('join', { userId: appStore.get().currentUser?.id });

    const handlePaymentConfirmation = () => {
      refetch();
      getCurentUserLogin();
    };

    socket.on('paymentConfirmation', handlePaymentConfirmation);
    socket.on('disconnect', () => {
      console.log('Disconnected from server');
    });

    return () => {
      console.log('Cleaning up socket...');
      socket.off('paymentConfirmation', handlePaymentConfirmation);
      socket.off('disconnect');
      socket.disconnect();
    };
  }, []);

  useEffect(() => {
    socket.emit('join', appStore.get().currentUser?.id);
  }, [appStore.get().currentUser?.id]);

  const handlePlanInfo = (id: string) => {
    const subscriptionPlanData = planInfo.find((plan) => plan.planId === id);
    if (subscriptionPlanData) {
      return (
        <div className=' mb-8 mx-auto'>
          {subscriptionPlanData.data.map((infoItem) => (
            <div
              key={infoItem.id}
              className=' flex justify-start items-center gap-4 px-4 tracking-wide my-1 text-gray-600'>
              {infoItem.enabled ? <FaRegCheckCircle className='success' /> : <FaRegTimesCircle className='fail' />}
              <div>{infoItem?.title}</div>
            </div>
          ))}
        </div>
      );
    }
    return <div className=' mb-8  text-gray-400'> no features added yet</div>;
  };

  return (
    <section className=' min-h-screen bg-gray-100 flex flex-col py-20 justify-start gap-20'>
      <div className='text-center '>
        <h2 className='text-4xl font-bold text-blue-700 m-0'>Our Subscription Plans</h2>
        <p className='text-gray-500 text-sm '>Choose the plan that best fits your needs and start your journey with us today</p>
      </div>
      <div className='flex justify-center items-center p-6 mx-auto'>
        <div className='grid md:grid-cols-2 2xl:grid-cols-4 grid-cols-1 gap-8'>
          {data?.listSubscriptionPlan.subscriptionPlans.map((plan) => (
            <div
              key={plan.id}
              className='relative flex flex-col p-6 mx-auto w-full text-center rounded-lg shadow-lg xl:p-8 bg-white
                     transition-all duration-300 ease-in-out overflow-hidden min-w-xs '>
              {!plan.price && (
                <div
                  className='absolute top-3 -right-12 bg-green-600 text-white text-xs font-bold px-3 py-1 
                           transform rotate-45 w-40 shadow-md'>
                  FREE
                </div>
              )}
              <div>
                <h3 className='m-0 p-0 text-2xl font-semibold text-gray-700'>{plan.name}</h3>
                <div className='font-light text-gray-500 sm:text-medium '>{plan.description}</div>
              </div>
              <div className='mx-auto my-8 text-gray-700'>
                <span className='mr-2 text-4xl font-extrabold '>
                  {plan.currency === currencyType.USD ? '$' : plan.currency} {plan.price}
                </span>
                <div className='text-gray-500 font-semibold'> {plan.durationDays} days</div>
              </div>
              {handlePlanInfo(plan.id)}

              {plan.name.toUpperCase() === SubscriptionPlanType.Trail &&
              data.listSubscriptionPlan.subscriptionPlans.some(
                (plan) => plan.name.toUpperCase() === SubscriptionPlanType.Trail && plan.isActivatedForUser,
              ) ? (
                <Button
                  disabled={true}
                  className='mt-auto rounded-lg '
                  variant='outline'>
                  Unavailable
                </Button>
              ) : plan.isActivatedForUser ? (
                <div className='mt-auto cursor-none text-green-600 p-3 font-bold text-sm rounded-md'>Current Active Plan</div>
              ) : (
                <ShowTooltip
                  showTool={plan.isActivatedForUser || !plan.isActive}
                  message='This subscription is unavailable at the moment'>
                  <Button
                    disabled={plan.isActivatedForUser || !plan.isActive}
                    className='mt-auto rounded-lg button'
                    onClick={() => {
                      if (plan.name === 'Trial') {
                        feedbackModalOpen();
                      } else {
                        setPlanId(plan.id);
                        purchaseInfoAction({
                          variables: {
                            planId: plan.id,
                          },
                          onCompleted() {
                            open();
                          },
                        });
                      }
                    }}>
                    Buy Now
                  </Button>
                </ShowTooltip>
              )}
            </div>
          ))}
        </div>
      </div>

      <PaymentModal
        refetch={() => refetch()}
        planId={planId}
        opened={opened}
        close={close}
        purchaseInfoData={purchaseInfoData?.paymentInfo as PaymentInfoResponse}
      />

      <Modal
        opened={feedbackModal}
        onClose={feedbackModalClose}
        title='Feedback form'>
        <form
          className='flex gap-2 flex-col'
          onSubmit={(e) => {
            e.preventDefault();
            const data = new FormData(e.currentTarget);
            FeedbackFormAction({
              variables: {
                createFeedbackInput: {
                  title: data.get('title') as string,
                  description: data.get('description') as string,
                },
              },
            });
          }}>
          <TextInput
            name='title'
            label='Title'
            placeholder='Enter the title here'
          />
          <Textarea
            name='description'
            rows={5}
            label='Description'
            placeholder='Enter the description here'
          />
          <Button
            type='submit'
            className=' my-4 '>
            Submit
          </Button>
        </form>
      </Modal>
    </section>
  );
}
