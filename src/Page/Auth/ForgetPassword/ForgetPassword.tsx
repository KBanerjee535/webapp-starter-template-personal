import React, { useState } from 'react';
import EmailIcon from '../../../Icons/Email-Icon';
import { useForm } from 'react-hook-form';
import { Link } from 'react-router-dom';
import routes from '../../../Lib/Routes/Routes';
import { Alert, Button, Input } from '@mantine/core';
import { PasswordResetRequestInput } from 'gql/graphql';
import { useMutation } from '@apollo/client';
import { PASSWORD_RESET_MUTATION } from 'graphql/auth/password-reset.mutation';
import { toast } from 'react-toastify';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';

const forgetFormSchema = z.object({
  email: z.string().email(),
});

export default function ForgetPassWordPage() {
  const [errorMessage, setErrorMessage] = useState<string>();

  const [forgetPasswordAction, { loading }] = useMutation(
    PASSWORD_RESET_MUTATION,
    {
      onCompleted: () => {
        toast.success('Password reset link sent to your email');
      },
      onError: (error) => {
        setErrorMessage(error.message);
      },
    }
  );

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<PasswordResetRequestInput>({
    resolver: zodResolver(forgetFormSchema),
  });

  const onSubmit = (data: PasswordResetRequestInput) => {
    forgetPasswordAction({ variables: { passwordReset: data } });
  };

  return (
    <div className='mx-auto flex flex-col w-full max-w-md px-4 py-8 bg-white rounded-lg shadow  sm:px-6 md:px-8 lg:px-10'>
      <div className='self-center mb-6 text-xl font-light text-gray-600 sm:text-2xl '>
        Forget your password?
      </div>
      <div className='mt-8'>
        <form onSubmit={handleSubmit(onSubmit)}>
          <Input.Wrapper
            label='Email'
            error={errors.email?.message}>
            <Input
              placeholder='Your email'
              size='lg'
              rightSection={<EmailIcon />}
              {...register('email')}
            />
          </Input.Wrapper>
          <div className='flex items-center mb-6 mt-4'>
            <div className='flex ml-auto'>
              <div className='inline-flex text-xs  text-gray-500 sm:text-sm  hover:text-gray-700'>
                Already have password{' '}
                <Link
                  to={routes.login.path}
                  className='ml-1 underline'>
                  {' '}
                  login
                </Link>
              </div>
            </div>
          </div>
          <div className='flex w-full'>
            <Button
              loading={loading}
              data-test-id='password-change-btn'
              type='submit'>
              Request password change
            </Button>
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
