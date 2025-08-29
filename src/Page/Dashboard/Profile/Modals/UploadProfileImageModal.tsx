import { Button, Modal } from '@mantine/core';
import { useForm } from 'react-hook-form';
import { useDropzone } from 'react-dropzone';
import { FormDataType } from 'Page/Dashboard/Posts/Types/types';
import { errorMessageToast, successMessageToast } from 'Lib/toastMessages';
import { RxCross2 } from 'react-icons/rx';
import { userSliceActions } from 'Lib/Store/User/User.Slice';
import { useAppDispatch, useAppSelector } from 'Lib/Store/hooks';
import { CurrentUserResponse } from 'gql/graphql';
import { AxiosClient } from 'Lib/axiosConfig';

export default function UploadProfileImageModal({
  opened,
  close,
}: {
  opened: true;
  close: () => void;
}) {
  const dispatch = useAppDispatch();
  const user = useAppSelector((state) => state.user.currentUser);
  const { handleSubmit, setValue, register, watch, reset } =
    useForm<FormDataType>({
      defaultValues: { file: null },
    });

  const uploadedFile = watch('file');

  const onDrop = (acceptedFiles: File[]) => {
    if (acceptedFiles.length > 0) {
      const file = acceptedFiles[0];
      if (file.type === 'image/jpeg') {
        setValue('file', file);
      } else {
        errorMessageToast('Only .jpg/.jpeg files are allowed.');
      }
    }
  };

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: { 'image/jpeg': [] },
    multiple: false,
  });

  const onSubmit = async (data: FormDataType) => {
    if (!data.file) {
      errorMessageToast('Please upload a file.');
      return;
    }

    const formData = new FormData();
    formData.append('file', data.file);

    //axios call
    try {
      const response = await AxiosClient.post('/media/profile-image', formData);
      if (response.data.profileImage) {
        dispatch(
          userSliceActions.setUser({
            ...user,
            profileImage: response.data.profileImage,
          } as CurrentUserResponse)
        );
        successMessageToast(
          'Your profile image has been updated successfully.'
        );
        close();
      }
    } catch (error: any) {
      errorMessageToast(error.message || 'Unable to update profile image.');
    }
  };

  return (
    <div>
      <Modal
        title='Update Profile Image'
        size={'xl'}
        opened={opened}
        onClose={close}>
        <form
          onSubmit={handleSubmit(onSubmit)}
          className='p-4 border rounded'>
          <div
            {...getRootProps()}
            className={`p-4 border-2 border-dashed rounded cursor-pointer ${
              isDragActive ? 'border-blue-500' : 'border-gray-300'
            }`}>
            <input {...getInputProps()} />
            {isDragActive ? (
              <p>Drop the files here ...</p>
            ) : (
              <p>
                Drag & drop a .jpg/.jpeg image file here, or{' '}
                <span data-testid="click" className='underline underline-offset-3 cursor-pointer text-blue-500 hover:text-blue-600'>
                  click
                </span>{' '}
                to select one
              </p>
            )}
          </div>

          {uploadedFile && (
            <div className='mt-2 '>
              <p>
                Selected file: <strong>{uploadedFile.name}</strong>
              </p>

              <div className='relative w-fit'>
                <button
                  onClick={() => reset()}
                  className=' absolute top-0 -right-2 rounded-full flex justify-center p-1 cursor-pointer'>
                  <RxCross2 size={15} />
                </button>
                <img
                  src={URL.createObjectURL(uploadedFile)}
                  alt='Preview'
                  className='mt-2 w-32 h-32 object-cover '
                />
              </div>
            </div>
          )}
          <input
            type='hidden'
            {...register('file')}
          />

          <Button
            data-testid="upload"
            variant='outline'
            color='blue'
            className='mt-4 flex justify-end'
            type='submit'
            >
            Upload
          </Button>
        </form>
      </Modal>
    </div>
  );
}
