import React, { useState } from 'react';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { toast } from 'react-toastify';
import { Link } from 'react-router-dom';
import { useMutation } from '@apollo/client';
import { useForm } from 'react-hook-form';
import { Alert, Button, Input, PasswordInput } from '@mantine/core';

import { SIGN_UP_MUTATION } from 'graphql/auth/signup.mutation';
import { SignupInput } from 'gql/graphql';
import EmailIcon from 'Icons/Email-Icon';
import routes from '../../../Lib/Routes/Routes';
import { passwordValidationSchema } from 'validators/passwordSchema';

const signUpFormSchema = z.object({
  email: z.string().email().trim(),
  password: passwordValidationSchema,
});

export default function RegisterPage() {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<SignupInput>({
    resolver: zodResolver(signUpFormSchema),
  });
  const [signUpError, setSignUpError] = useState<string | null>();
  const [signupAction, { loading }] = useMutation(SIGN_UP_MUTATION, {
    onCompleted: () => {
      console.log('User created');
      toast.success('Please check your email for verification');
      setSignUpError(null);
      reset();
    },
    onError: (error) => {
      console.log(error);
      setSignUpError(error.message);
    },
  });

  const onSubmit = (data: SignupInput) => {
    signupAction({ variables: { signupInput: data } });
  };

  return (
    <div className='mx-auto flex flex-col max-w-md px-4 py-8 bg-white rounded-lg shadow  sm:px-6 md:px-8 lg:px-10'>
      <div className='self-center mb-2 text-xl font-light text-gray-800 sm:text-2xl'>Create a new account</div>
      <span className='justify-center text-sm text-center text-gray-500 flex-items-center'>
        Already have an account ?
        <Link
          to={routes.login.path}
          className='ml-2 text-sm text-blue-500 underline hover:text-blue-700'>
          Sign in
        </Link>
      </span>
      <div className='p-6 mt-8'>
        <form onSubmit={handleSubmit(onSubmit)}>
          <div className='mb-2'>
            <Input.Wrapper
              label='Email'
              error={errors.email?.message}>
              <Input
                data-testid='email-input'
                placeholder='Your email'
                size='lg'
                rightSection={<EmailIcon />}
                {...register('email')}
              />
            </Input.Wrapper>
          </div>
          <div className='mt-4 mb-2'>
            <Input.Wrapper
              label='Password'
              description=''
              error={errors.password?.message}>
              <PasswordInput
                data-testid='password-input'
                placeholder='Your password'
                size='lg'
                type='password'
                {...register('password')}
              />
            </Input.Wrapper>
          </div>
          <div className='flex w-full my-4'>
            <Button
              data-testid='register-button'
              loading={loading}
              data-test-id='register-btn'
              type='submit'>
              Register
            </Button>
          </div>

          {signUpError && (
            <Alert
              variant='filled'
              color='red'
              className='mt-4'>
              {signUpError}
            </Alert>
          )}
        </form>
      </div>
    </div>
  );
}
