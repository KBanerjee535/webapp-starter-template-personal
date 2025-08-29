import { Button, NumberInput, Select, Switch, Textarea, TextInput } from '@mantine/core';
import { useNavigate } from 'react-router-dom';
import { subscriptionPlanManagementRoute } from '../subscription-plan-management-routes';
import { IoArrowBackOutline } from 'react-icons/io5';
import { Controller, useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { addSubscriptionPlanSchemaType, CurrencyValues } from '../types';
import { addSubscriptionPlanSchema } from '../schema';
import { useMutation } from '@apollo/client';
import { CREATE_SUBSCRIPTION_PLAN } from 'graphql/subscription/create-subscription-plan.mutation';
import { successMessageToast } from 'Lib/toastMessages';
import { errorHandler } from 'Lib/errorHandler';
import { UPDATE_SUBSCRIPTION_PLAN } from 'graphql/subscription/update-subscription-plan.mutation';

export default function AddEditSubscriptionPlan({
  data,
  onComplete,
}: {
  data?: addSubscriptionPlanSchemaType;
  onComplete?: () => void;
}) {
  const navigate = useNavigate();

  const {
    register,
    handleSubmit,
    control,
    reset,
    formState: { errors },
  } = useForm<addSubscriptionPlanSchemaType>({
    resolver: zodResolver(addSubscriptionPlanSchema),
    defaultValues: data
      ? { ...data }
      : {
          currency: CurrencyValues.DOLLAR,
          isActive: false,
        },
  });

  const [addSubscriptionPlanAction] = useMutation(CREATE_SUBSCRIPTION_PLAN);
  const [updateSubscriptionPlanAction] = useMutation(UPDATE_SUBSCRIPTION_PLAN);

  const handleNewSubscriptionPlan = (formData: addSubscriptionPlanSchemaType) => {
    !data
      ? addSubscriptionPlanAction({
          variables: { input: { ...formData } },
          onCompleted() {
            reset();
            successMessageToast('New subscription plan added successfully!');
            navigate(subscriptionPlanManagementRoute.subscriptionPlanList.path);
          },
          onError: (error) => errorHandler({ showToast: true, error }),
        })
      : updateSubscriptionPlanAction({
          variables: { input: { ...formData, id: data.id as string } },
          onCompleted() {
            reset();
            onComplete && onComplete();
            successMessageToast(' Subscription plan updated successfully!');
            navigate(subscriptionPlanManagementRoute.subscriptionPlanList.path);
          },
          onError: (error) => errorHandler({ showToast: true, error }),
        });
  };

  return (
    <div className={`w-full rounded-md mx-auto gap-8 flex-col my-4 ${!data ? 'lg:w-3/4 p-8 bg-white shadow-lg' : 'p-4'}`}>
      {!data && (
        <div className='flex justify-start items-center gap-2 mb-8'>
          <Button
            onClick={() => navigate(subscriptionPlanManagementRoute.subscriptionPlanList.path)}
            className=' bg-transparent hover:bg-transparent text-blue-500 hover:text-blue-800 p-0 m-0'>
            <IoArrowBackOutline size={18} />
          </Button>
          <div className='m-0 text-xl font-bold'>Add New Subscription Plan</div>
        </div>
      )}

      <form
        className=' space-y-4 '
        onSubmit={handleSubmit(handleNewSubscriptionPlan)}>
        <TextInput
          label='Name'
          placeholder={`Enter the name of plan here`}
          {...register('name', { onChange: (e) => (e.target.value = e.target.value.trimStart()) })}
          error={errors.name?.message}
        />

        <Textarea
          label='Description'
          rows={4}
          placeholder='Describe subscription plan here'
          {...register('description', { onChange: (e) => (e.target.value = e.target.value.trimStart()) })}
          error={errors.description?.message}
        />

        <Controller
          name='durationDays'
          control={control}
          render={({ field }) => (
            <NumberInput
              label='Duration (in days)'
              placeholder='Enter the duration of plan here'
              value={field.value}
              onChange={(value) => field.onChange(value)}
              error={errors.durationDays?.message}
            />
          )}
        />

        <div className=' flex flex-col lg:flex-row justify-center items-start gap-4'>
          <Controller
            name='price'
            control={control}
            render={({ field }) => (
              <NumberInput
                className=' w-full'
                label='Price'
                value={field.value}
                placeholder='Enter the price of plan here'
                onChange={(value) => field.onChange(value)}
                error={errors.price?.message}
              />
            )}
          />

          <Controller
            name='currency'
            control={control}
            render={({ field }) => (
              <Select
                className=' lg:w-fit w-full'
                label='Pick currency'
                defaultValue={CurrencyValues.DOLLAR}
                placeholder='Pick value'
                data={Object.values(CurrencyValues)}
                value={field.value}
                onChange={(value) => field.onChange(value)}
                error={errors.currency?.message}
              />
            )}
          />
        </div>

        <div className=' flex flex-col md:flex-row justify-end items-end md:items-center md:gap-10 gap-2 pt-8'>
          <Controller
            name='isActive'
            control={control}
            render={({ field }) => (
              <Switch
                label='Activate Plan'
                checked={field.value}
                onChange={(value) => field.onChange(value)}
                error={errors.price?.message}
              />
            )}
          />
          <Button type='submit'>{data ? 'Edit' : 'Create'} Subscription</Button>
        </div>
      </form>
    </div>
  );
}
