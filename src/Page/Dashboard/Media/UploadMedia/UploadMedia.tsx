import { Button, Modal } from '@mantine/core';
import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { useDropzone } from 'react-dropzone';
import { errorMessageToast, successMessageToast } from 'Lib/toastMessages';
import { appStore } from 'Lib/appStore';
import { ApolloQueryResult } from '@apollo/client';
import { ListMediaQuery } from 'gql/graphql';

import { FormDataType } from 'Page/Dashboard/Posts/Types/types';
import { appEnv } from 'Lib/appConfig';
import MediaMimeTypeComponent from '../MediaMimeTypeComponent/MediaMimeTypeComponent';

export default function UploadMedia({
  opened,
  close,
  refetch,
}: {
  opened: true;
  close: () => void;
  refetch: () => Promise<ApolloQueryResult<ListMediaQuery>>;
}) {
  const [mediaUploadLoading, setUploadMediaLoading] = useState(false);
  const store = appStore.get();
  const { handleSubmit, setValue, register, watch } = useForm<FormDataType>({
    defaultValues: { file: null },
  });

  const onDrop = (acceptedFiles: File[]) => {
    if (acceptedFiles.length > 0) {
      const file = acceptedFiles[0];
      setValue('file', file);
    }
  };

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: undefined,
    multiple: false,
  });

  const onSubmit = async (data: FormDataType) => {
    setUploadMediaLoading(true);

    if (!data.file) {
      errorMessageToast('Please Upload a file.');
      return;
    }

    const formData = new FormData();
    formData.append('file', data.file);

    try {
      const response = await fetch(`${appEnv.VITE_REST_API_BASE_URL}/media/upload`, {
        method: 'POST',
        body: formData,
        headers: {
          Authorization: store.loginResponse ? `Bearer ${store.loginResponse.token}` : '',
          currentworkspaceid: store.selectedWorkSpace?.id || '',
        },
      });

      if (response.ok) {
        successMessageToast('File uploaded successfully');
        refetch();
        close();
        setUploadMediaLoading(false);
      } else {
        setUploadMediaLoading(false);
        errorMessageToast('Unable to upload file');
      }
    } catch (error) {
      console.error('Error:', error);
    }
  };

  const uploadedFile = watch('file');

  return (
    <div>
      <Modal
        title='Upload Image'
        size={'xl'}
        opened={opened}
        onClose={close}>
        <form
          onSubmit={handleSubmit(onSubmit)}
          className='p-4 border rounded'>
          <div
          data-testid="upload"
            {...getRootProps()}
            className={`p-4 border-2 border-dashed rounded cursor-pointer ${
              isDragActive ? 'border-blue-500' : 'border-gray-300'
            }`}>
            <input {...getInputProps()} />
            {isDragActive ? (
              <p>Drop the files here ...</p>
            ) : (
              <p>
                Drag & drop file here, or{' '}
                <span className='underline underline-offset-3 cursor-pointer text-green-500 hover:text-green-600'>click</span> to
                select one
              </p>
            )}
          </div>

          {uploadedFile && (
            <div className='mt-2'>
              <p>
                Selected file: <strong>{uploadedFile.name}</strong>
              </p>
              {uploadedFile.type.includes('image') && (
                <img
                  src={URL.createObjectURL(uploadedFile)}
                  alt='Preview'
                  className='mt-2 w-32 h-32 object-cover'
                />
              )}
              <MediaMimeTypeComponent mimeType={uploadedFile.type} />
            </div>
          )}

          <input
            type='hidden'
            {...register('file')}
          />

          <Button
            variant='outline'
            color='green'
            type='submit'
            loading={mediaUploadLoading}
            className='mt-4 flex justify-end'
            data-testid="upload_image">  
            Upload
          </Button>
        </form>
      </Modal>
    </div>
  );
}
