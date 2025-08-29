import { useEffect } from 'react';
import { columnType } from '../types';
import { useMutation } from '@apollo/client';
import { errorHandler } from 'Lib/errorHandler';
import { SubscriptionFeature } from 'gql/graphql';
import { zodResolver } from '@hookform/resolvers/zod';
import { subscriptionPlanInfoSchema } from './schema';
import { Controller, useForm } from 'react-hook-form';
import { successMessageToast } from 'Lib/toastMessages';
import { Button, Modal, Select, Switch, Textarea, TextInput } from '@mantine/core';
import { CREATE_SUBSCRIPTION_PLAN_INFO } from 'graphql/subscription/planInfo/create-subscription-plan-info.mutation';
import { UPDATE_SUBSCRIPTION_PLAN_INFO } from 'graphql/subscription/planInfo/update-subscription-plan-info.mutation';

export default function AddEditSubscriptionPlan({
  data,
  opened,
  close,
  id,
}: {
  data?: columnType;
  opened: boolean;
  close: () => void;
  id: string;
}) {
  const {
    reset,
    register,
    handleSubmit,
    control,
    formState: { errors },
  } = useForm<columnType>({
    resolver: zodResolver(subscriptionPlanInfoSchema),
    defaultValues: data?.id
      ? { ...data }
      : {
          feature: SubscriptionFeature.Media,
          enabled: false,
        },
  });

  const [updateSubscriptionPlanInfoAction] = useMutation(UPDATE_SUBSCRIPTION_PLAN_INFO);
  const [addSubscriptionPlanInfoAction] = useMutation(CREATE_SUBSCRIPTION_PLAN_INFO);

  const handleNewSubscriptionPlan = (formData: columnType) => {
    !data?.id
      ? addSubscriptionPlanInfoAction({
          variables: {
            input: { ...formData, planId: id },
          },
          onCompleted() {
            reset();
            successMessageToast('Subscription plan info added successfully!');
            close();
          },
          onError: (error) => errorHandler({ showToast: true, error }),
        })
      : updateSubscriptionPlanInfoAction({
          variables: {
            input: { ...formData, id: data?.id as string, planId: id },
          },
          onCompleted() {
            reset();
            successMessageToast('Subscription plan info edited successfully!');
            close();
          },
          onError: (error) => errorHandler({ showToast: true, error }),
        });
  };

  useEffect(() => {
    if (data) {
      reset(data);
    }
  }, [data, reset]);

  return (
    <Modal
      opened={opened}
      size={'lg'}
      onClose={close}
      title={data?.id ? 'Edit Subscription Plan Information' : 'Add Subscription Plan Information'}>
      <div className={`w-full rounded-md mx-auto gap-8 flex-col my-4 p-4`}>
        <form
          className=' space-y-4 '
          onSubmit={handleSubmit(handleNewSubscriptionPlan)}>
          <TextInput
            label='Name'
            placeholder={`Enter the name of plan here`}
            {...register('title', { onChange: (e) => (e.target.value = e.target.value.trimStart()) })}
            error={errors.title?.message}
          />

          <Textarea
            label='Description'
            rows={4}
            placeholder='Describe subscription plan here'
            {...register('description', { onChange: (e) => (e.target.value = e.target.value.trimStart()) })}
            error={errors.description?.message}
          />

          <Controller
            name='feature'
            control={control}
            render={({ field }) => (
              <Select
                className=' w-full'
                label='Pick a value'
                defaultValue={SubscriptionFeature.Media}
                placeholder='Pick value'
                data={Object.values(SubscriptionFeature)}
                value={field.value}
                onChange={(value) => field.onChange(value)}
                error={errors.feature?.message}
              />
            )}
          />

          <div className=' flex flex-col md:flex-row justify-end items-end md:items-center md:gap-10 gap-2 pt-8'>
            <Controller
              name='enabled'
              control={control}
              render={({ field }) => (
                <Switch
                  label='Enable Feature?'
                  checked={field.value}
                  onChange={(value) => field.onChange(value)}
                  error={errors.enabled?.message}
                />
              )}
            />
            <Button type='submit'>{data?.id ? 'Edit' : 'Create'} Plan Information</Button>
          </div>
        </form>
      </div>
    </Modal>
  );
}
