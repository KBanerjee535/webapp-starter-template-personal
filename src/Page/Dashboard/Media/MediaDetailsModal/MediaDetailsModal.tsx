import React, { useEffect, useState, useRef } from 'react';
import 'react-image-crop/dist/ReactCrop.css';
import { useLazyQuery } from '@apollo/client';
import { Button, Modal } from '@mantine/core';
import { filesize } from 'filesize';

import { formatDate } from 'Lib/dateFormatter';
import { errorHandler } from 'Lib/errorHandler';
import { GET_MEDIA_FILE } from 'graphql/media/get-media-file.query';
import { useAppSelector } from 'Lib/Store/hooks';
import { RootState } from 'Lib/Store/Store';
import MediaMimeTypeComponent from '../MediaMimeTypeComponent/MediaMimeTypeComponent';
import { findPermission } from 'Lib/Guards/RolePermission/helpler';
import { PrivilegeGroup, PrivilegeName } from 'gql/graphql';

export default function MediaDetailsModal({
  close,
  opened,
  mediaFileData,
  setMediaFileData,
  openEditMediaModal,
}: {
  close: () => void;
  opened: boolean;
  mediaFileData?: any;
  setMediaFileData: (data: any) => void;
  openEditMediaModal: () => void;
}) {
  const [currentImageUrl, setCurrentImageUrl] = useState<string | null>(null);
  const [originalMediaFileData, setOriginalMediaFileData] = useState<any | null>(null);

  const selectedMediaId = useAppSelector((state: RootState) => state.selectMediaId.paramsId);

  const imgRef = useRef<HTMLImageElement>(null);

  const [getMediaDetails] = useLazyQuery(GET_MEDIA_FILE);

  function getMediaFileDetails() {
    getMediaDetails({
      variables: {
        getFileInput: {
          id: selectedMediaId as string,
        },
      },
      onCompleted: (data) => {
        setMediaFileData(data.getFile);
        setOriginalMediaFileData(data.getFile);
        setCurrentImageUrl(`${data.getFile?.url}`);
      },
      onError: (error) => {
        errorHandler({ error, showToast: true });
      },
      fetchPolicy: 'no-cache',
    });
  }

  useEffect(() => {
    if (opened) {
      getMediaFileDetails();
    }
  }, [opened]);

  if (mediaFileData) {
    return (
      <Modal
        title='File Details'
        centered
        opened={opened}
        size='70%'
        onClose={close}>
        <div className='p-4 flex gap-4 justify-between'>
          <div className='w-1/2'>
            <div className='max-w-full'>
              {mediaFileData.mimeType.includes('image') && (
                <img
                  ref={imgRef}
                  src={currentImageUrl || ''}
                  alt={mediaFileData.name}
                  className='w-full rounded-lg'
                />
              )}
              <MediaMimeTypeComponent mimeType={mediaFileData.mimeType} />
            </div>
            {findPermission(PrivilegeName.Update, PrivilegeGroup.Media) && mediaFileData?.mimeType?.includes('image') && (
              <Button
                className='mt-2'
                onClick={() => {
                  openEditMediaModal();
                }}>
                Edit Media
              </Button>
            )}
          </div>

          <div className='w-1/2 bg-zinc-200 p-4 rounded-lg flex flex-col justify-between h-96 overflow-auto'>
            <div className='flex flex-col items-start'>
              <p className='m-0 font-semibold'>
                Name: <span className='font-normal'>{mediaFileData.name}</span>
              </p>
              <p className='m-0 font-semibold'>
                Uploaded On: <span className='font-normal'>{formatDate(mediaFileData.createdAt)}</span>
              </p>
              <p className='m-0 font-semibold'>
                Mime Type: <span className='font-normal'>{mediaFileData.mimeType}</span>
              </p>
              <p className='m-0 font-semibold'>
                Memory: <span className='font-normal'>{filesize(mediaFileData.size, { standard: 'jedec' })}</span>
              </p>
              {mediaFileData.resizeImages.length > 0 && (
                <>
                  <p className='m-0 font-semibold'>Resized Images : </p>
                  <div className='flex flex-col gap-2 mt-2 w-full'>
                    <Button
                      variant='outline'
                      color='green'
                      onClick={() => {
                        setCurrentImageUrl(`${originalMediaFileData.url}`);
                        setMediaFileData(originalMediaFileData);
                      }}
                      className='px-4 py-2 rounded w-full'>
                      Original Image
                    </Button>

                    {mediaFileData.resizeImages.map((resize: any) => (
                      <Button
                        key={resize.id}
                        variant='outline'
                        color='green'
                        onClick={() => {
                          setCurrentImageUrl(`${resize.url}`);
                          setMediaFileData({
                            ...resize,
                            resizeImages: mediaFileData.resizeImages,
                          });
                        }}
                        className='px-4 py-2 rounded w-full'>
                        {resize.name || `Image ${resize.id}`}
                      </Button>
                    ))}
                  </div>
                </>
              )}
            </div>
          </div>
        </div>
      </Modal>
    );
  }
}
