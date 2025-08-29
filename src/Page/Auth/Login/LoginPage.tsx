import { z } from 'zod';
import { useState } from 'react';
import { appStore } from 'Lib/appStore';
import { Link, useNavigate } from 'react-router-dom';
import { LoginInput } from 'gql/graphql';
import { useForm } from 'react-hook-form';
import { useLazyQuery } from '@apollo/client';
import routes from '../../../Lib/Routes/Routes';
import { useViewportSize } from '@mantine/hooks';
import EmailIcon from '../../../Icons/Email-Icon';
import { zodResolver } from '@hookform/resolvers/zod';
import { LOGIN_QUERY } from 'graphql/auth/login.query';
import { Alert, Button, Input, PasswordInput } from '@mantine/core';
import { getCurentUserLogin } from './currentUserHelper';

const loginFormSchema = z.object({
  email: z.string().email(),
  password: z.string().trim().min(1, 'Password is required'),
});

export default function LoginPage() {
  const navigate = useNavigate();
  const { height } = useViewportSize();
  const [errorMessage, setErrorMessage] = useState<string>();

  const [loginAction, { loading }] = useLazyQuery(LOGIN_QUERY, {
    onCompleted: async (data) => {
      //storing login response
      const store = appStore.get();
      store.loginResponse = data.login;
      appStore.set(store);
      const sessionStore = appStore.getSession();

      //handle local and redux storage
      const userData = await getCurentUserLogin();

      //navigation
      if (sessionStore.sessionUrl.length > 0) {
        navigate(sessionStore.sessionUrl);
        appStore.clearSession();
      } else if (userData?.currentUser && !userData.currentUser.workspace.length) {
        navigate(routes.createWorkspace.path);
      } else {
        navigate(routes.home.path);
      }
    },
    onError: (error) => setErrorMessage(error.message),
  });

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginInput>({
    resolver: zodResolver(loginFormSchema),
  });

  const onSubmit = (data: LoginInput) => {
    loginAction({ variables: { loginInput: data } });
  };

  return (
    <div
      style={{ height: `${height}px` }}
      className='flex justify-center items-center'>
      <div className='mx-auto flex flex-col w-full max-w-md px-4 py-8 bg-white rounded-lg shadow  sm:px-6 md:px-8 lg:px-10'>
        <div className='self-center mb-6 text-xl font-light text-gray-600 sm:text-2xl '>Login To Your Account</div>
        <div className='mt-8'>
          <form onSubmit={handleSubmit(onSubmit)}>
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

            <Input.Wrapper
              label='Password'
              className='mt-4'
              error={errors.password?.message}>
              <PasswordInput
                data-testid='password-input'
                placeholder='Your password'
                size='lg'
                type='password'
                {...register('password')}
              />
            </Input.Wrapper>
            <div className='flex items-center mb-6 mt-4'>
              <div className='flex ml-auto'>
                <Link
                  data-testid='forget-password'
                  to={routes.forgetPassword.path}
                  className='inline-flex text-xs  text-gray-500 sm:text-sm  hover:text-gray-700'>
                  Forgot Your Password?
                </Link>
              </div>
            </div>
            <div className='flex w-full'>
              <Button
                data-testid='login-button'
                type='submit'
                data-test-id='login'
                loading={loading}>
                Login
              </Button>
            </div>
          </form>
        </div>
        {errorMessage && (
          <Alert
            variant='filled'
            color='red'
            className='mt-4'>
            {errorMessage}
          </Alert>
        )}
        <div className='flex items-center justify-center mt-6'>
          <Link
            data-testid='register-link'
            to={routes.register.path}
            className='inline-flex items-center text-xs  text-center text-gray-500 hover:text-gray-700'>
            <span className='ml-2'>You don&#x27;t have an account?</span>
          </Link>
        </div>
      </div>
    </div>
  );
}
