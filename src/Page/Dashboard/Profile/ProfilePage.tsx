import { useAppDispatch, useAppSelector } from 'Lib/Store/hooks';
import { Avatar, Button, PasswordInput, TextInput } from '@mantine/core';
import { useForm } from 'react-hook-form';
import { profilePersonalInfoSchema, profilePasswordChangeSchema } from 'validators/profileSchema';
import { zodResolver } from '@hookform/resolvers/zod';
import { useMutation } from '@apollo/client';
import { UPDATE_PROFILE_DATA } from 'graphql/user/update-user-details.mutation';
import { errorHandler } from 'Lib/errorHandler';
import { successMessageToast } from 'Lib/toastMessages';
import { MdOutlineModeEdit } from 'react-icons/md';
import UploadProfileImageModal from './Modals/UploadProfileImageModal';
import { useDisclosure } from '@mantine/hooks';
import { profileSchemaType } from './types/types';
import { userSliceActions } from 'Lib/Store/User/User.Slice';
import { CurrentUserResponse } from 'gql/graphql';
import { useState } from 'react';
import { profileStyle } from './profileStyle';

export default function ProfilePage() {
  const dispatch = useAppDispatch();
  const [editProfile, setEditProfile] = useState(false);
  const [opened, { open, close }] = useDisclosure(false);
  const [editPassword, setEditPassword] = useState(false);
  const user = useAppSelector((state) => state.user.currentUser);
  const [updatedProfile, setUpdatedProfile] = useState(false);

  const { classes } = profileStyle();

  const {
    getValues,
    register: personalInfoRegister,
    handleSubmit: handlePersonalInfoSubmit,
    formState: { errors: personalInfoErrors },
  } = useForm({
    resolver: zodResolver(profilePersonalInfoSchema),
    defaultValues: {
      name: user?.name || '',
      email: user?.email || '',
    },
  });

  const {
    register: passwordRegister,
    handleSubmit: handlePasswordSubmit,
    formState: { errors: passwordErrors },
    reset,
  } = useForm({
    resolver: zodResolver(profilePasswordChangeSchema),
    defaultValues: {
      password: '',
      confirmPassword: '',
    },
  });

  const [updateProfileAction, { loading: updatingProfile }] = useMutation(UPDATE_PROFILE_DATA, {
    onCompleted: () => {
      if (updatedProfile) {
        dispatch(
          userSliceActions.setUser({
            ...user,
            name: getValues().name,
          } as CurrentUserResponse),
        );
        setUpdatedProfile(false);
        successMessageToast('Profile has been updated successfully');
      } else {
        successMessageToast('Password has been updated successfully');
        reset();
      }
      setEditPassword(false);
      setEditProfile(false);
    },
    onError: (error) => {
      errorHandler({ error, showToast: true });
    },
  });

  const getChangedValues = (data: profileSchemaType) => {
    const initialValues: profileSchemaType = {
      name: user?.name || '',
      password: '',
      confirmPassword: '',
    };

    const changedValues = Object.entries(data).reduce<Partial<profileSchemaType>>((changes, [key, value]) => {
      if (initialValues[key as keyof profileSchemaType] !== value) {
        changes[key as keyof profileSchemaType] = value;
      }
      return changes;
    }, {});

    return changedValues;
  };

  const handlePersonalInfoUpdate = (data: profileSchemaType) => {
    setUpdatedProfile(true);
    const updatedValue = getChangedValues(data);
    Object.values(updatedValue).length > 0 &&
      updateProfileAction({
        variables: { updateProfileInput: updatedValue },
      });
  };

  const handlePasswordUpdate = (data: profileSchemaType) => {
    const updatedValue = getChangedValues(data);
    Object.values(updatedValue).length > 0 &&
      updateProfileAction({
        variables: { updateProfileInput: { password: data.password } },
      });
  };

  const onTrim = (e: { target: { value: string } }) => (e.target.value = e.target.value.trimStart());

  return (
    <div className='mt-8 max-w-3xl rounded-b-lg mx-auto shadow-md'>
      <div
        className={`flex flex-col md:flex-row md:justify-between items-center rounded-t-lg md:px-8 md:py-4 p-4 ${classes.header}`}>
        <h2 className='m-0 text-xl'>{user?.name}</h2>
        <div className=' rounded-full relative'>
          <Avatar
            size={80}
            src={user?.profileImage}
            name={user?.name || ''}
          />
          <Button
            data-testid='edit-profile-image'
            color='green'
            style={{ borderRadius: '20px 20px 20px 20px ' }}
            onClick={open}
            className=' text-xs absolute bottom-2 -right-2 p-1 rounded-full'
            size='compact-sm'>
            <MdOutlineModeEdit size={15} />
          </Button>
        </div>
      </div>

      {/* Personal Information Form */}
      <form
        onSubmit={handlePersonalInfoSubmit(handlePersonalInfoUpdate)}
        className='p-4'>
        <div className=' flex justify-between items-center'>
          <h3>Personal Information</h3>
          {editProfile ? (
            <div className=' space-x-2'>
              <Button
                data-testid='cancel'
                className=' text-xs p-2'
                variant='outline'
                onClick={() => setEditProfile(false)}>
                cancel
              </Button>
              <Button
                data-testid='save'
                type='submit'
                className=' text-xs p-2'
                variant='filled'
                loading={updatingProfile}
                loaderProps={{ type: 'dots' }}>
                Save
              </Button>
            </div>
          ) : (
            <Button
              data-testid='update-profile'
              className=' text-xs p-2'
              variant='outline'
              onClick={() => setEditProfile(true)}>
              Update Profile
            </Button>
          )}
        </div>
        <div className=' space-y-2'>
          <TextInput
            data-testid='name'
            label='Name'
            placeholder='Enter your name'
            error={personalInfoErrors.name?.message}
            {...personalInfoRegister('name', { onChange: onTrim })}
            readOnly={!editProfile}
          />
          <TextInput
            data-testid='email'
            label='Email'
            placeholder='Enter your email'
            error={personalInfoErrors.email?.message}
            {...personalInfoRegister('email')}
            disabled
            readOnly
          />
        </div>
      </form>

      {/* Password Change Form */}
      <form
        onSubmit={handlePasswordSubmit(handlePasswordUpdate)}
        className='p-4'>
        <div className=' flex justify-between items-center'>
          <h3>Change Password</h3>
          {editPassword ? (
            <div className=' space-x-2'>
              <Button
                data-testid='cancel'
                className=' text-xs p-2'
                variant='outline'
                onClick={() => setEditPassword(false)}>
                cancel
              </Button>
              <Button
                data-testid='save'
                type='submit'
                className=' text-xs p-2'
                variant='filled'
                loading={updatingProfile}
                loaderProps={{ type: 'dots' }}>
                Save
              </Button>
            </div>
          ) : (
            <Button
              data-testid='update-password'
              className=' text-xs p-2'
              variant='outline'
              onClick={() => setEditPassword(true)}>
              Update Password
            </Button>
          )}
        </div>

        {editPassword && (
          <div className=' space-y-2'>
            <PasswordInput
              data-testid='password'
              label='Password'
              placeholder='Enter your new password'
              error={passwordErrors.password?.message}
              {...passwordRegister('password', { onChange: onTrim })}
            />
            <PasswordInput
              data-testid='confirm-password'
              label='Confirm Password'
              placeholder='Confirm your password'
              error={passwordErrors.confirmPassword?.message}
              {...passwordRegister('confirmPassword', { onChange: onTrim })}
            />
          </div>
        )}
      </form>

      {opened && (
        <UploadProfileImageModal
          opened={opened}
          close={() => close()}
        />
      )}
    </div>
  );
}
