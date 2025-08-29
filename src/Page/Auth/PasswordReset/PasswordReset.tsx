import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import routes from '../../../Lib/Routes/Routes';
import { Alert, Button, Input, PasswordInput, Stack } from '@mantine/core';
import { useMutation } from '@apollo/client';
import { toast } from 'react-toastify';
import { RESET_PASSWORD_MUTATION } from 'graphql/auth/reset-password.mutation';
import { useNavigate } from 'react-router-dom';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';
import { passwordValidationSchema } from 'validators/passwordSchema';

const passwordChangeFormSchema = z
  .object({
    password: passwordValidationSchema,
    confirmPassword: z.string().trim(),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: 'Confirm Password not matched!',
    path: ['confirmPassword'],
  });

interface PasswordResetRequestFields {
  password: string;
  confirmPassword: string;
}

export default function PasswordResetPage() {
  const [errorMessage, setErrorMessage] = useState<string>();
  const navigate = useNavigate();

  const [resetPasswordAction, { loading }] = useMutation(RESET_PASSWORD_MUTATION, {
    onCompleted: () => {
      toast.success('Password Changed Successfully. Please login');
      navigate(routes.login.path);
    },
    onError: (error) => {
      setErrorMessage(error.message);
    },
  });

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<PasswordResetRequestFields>({
    resolver: zodResolver(passwordChangeFormSchema),
  });

  const onSubmit = (data: PasswordResetRequestFields) => {
    resetPasswordAction({
      variables: {
        resetPassword: {
          password: data.password,
        },
      },
    });
  };

  return (
    <div className='mx-auto flex flex-col w-full max-w-md px-4 py-8 bg-white rounded-lg shadow  sm:px-6 md:px-8 lg:px-10'>
      <div className='self-center mb-6 text-xl font-light text-gray-600 sm:text-2xl '>Change Your password</div>
      <div className='mt-8'>
        <form onSubmit={handleSubmit(onSubmit)}>
          <Stack>
            <Input.Wrapper
              label='Password'
              className='mt-4'
              error={errors.password?.message}>
              <PasswordInput
                size='lg'
                {...register('password')}
              />
            </Input.Wrapper>
            <Input.Wrapper
              label='Confirm Password'
              className='mt-4'
              error={errors.confirmPassword?.message}>
              <PasswordInput
                size='lg'
                {...register('confirmPassword')}
              />
            </Input.Wrapper>
          </Stack>

          <div className='flex items-center mt-4'>
            <div className='flex ml-auto'>
              <Button
                loading={loading}
                data-test-id='change-password-btn'
                type='submit'>
                Change Password
              </Button>
            </div>
          </div>
        </form>
        {errorMessage && (
          <Alert
            variant='filled'
            color='red'
            className='mt-4'>
            {errorMessage}
          </Alert>
        )}
      </div>
    </div>
  );
}
