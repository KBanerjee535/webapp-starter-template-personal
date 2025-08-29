/* eslint-disable max-lines */
import React, { useEffect, useState, useRef } from 'react';
import ReactCrop, { Crop, PixelCrop, centerCrop, makeAspectCrop } from 'react-image-crop';
import 'react-image-crop/dist/ReactCrop.css';
import { useLazyQuery, useMutation } from '@apollo/client';
import { Button, Input, Modal } from '@mantine/core';
import { GridRowId } from '@mui/x-data-grid';
import { CiCrop } from 'react-icons/ci';
import { filesize } from 'filesize';

import { formatDate } from 'Lib/dateFormatter';
import { errorHandler } from 'Lib/errorHandler';
import { GET_MEDIA_FILE } from 'graphql/media/get-media-file.query';
import { RESIZE_MEDIA_FILE } from 'graphql/media/resize-media-file.mutation';
import { successMessageToast } from 'Lib/toastMessages';
import { useAppDispatch, useAppSelector } from 'Lib/Store/hooks';
import { RootState } from 'Lib/Store/Store';
import { setParamsId } from 'Lib/Store/SelectMediaId/SelectMediaId.Slice';

interface EditMediaPropsInterface {
  id: GridRowId;
  close: () => void;
  opened: boolean;
  mediaFileData: any;
  setMediaFileData: (data: any) => void;
  closeMediaDetails: () => void;
}

export default function MediaEditModal({
  id,
  close,
  opened,
  mediaFileData,
  setMediaFileData,
  closeMediaDetails,
}: EditMediaPropsInterface) {
  const [crop, setCrop] = useState<Crop | null>(null);
  const [completedCrop, setCompletedCrop] = useState<PixelCrop | null>(null);
  const [aspect, setAspect] = useState<number | null>(16 / 9);
  const [enableCropWindow, setEnableCropWindow] = useState(true);
  const [currentImageUrl, setCurrentImageUrl] = useState<string | null>(null);
  const [width, setWidth] = useState(0);
  const [height, setHeight] = useState(0);
  const [resize, setResize] = useState({
    width: 100,
    height: 100,
    top: 0,
    left: 0,
  });
  const [dimensions, setDimensions] = useState({
    width: '',
    height: '',
  });
  const [originalMediaFileData, setOriginalMediaFileData] = useState<any | null>(null);

  const dispatch = useAppDispatch();
  const selectedMediaId = useAppSelector((state: RootState) => state.selectMediaId.paramsId);

  const dimensionRef = useRef<HTMLDivElement>(null);

  const imgRef = useRef<HTMLImageElement>(null);

  const [getMediaDetails] = useLazyQuery(GET_MEDIA_FILE);

  const [sendResizedDimensions, { loading: resizedImageLoading }] = useMutation(RESIZE_MEDIA_FILE);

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
      closeMediaDetails();
    }
  }, [opened]);

  function onImageLoad(e: React.SyntheticEvent<HTMLImageElement>) {
    const { naturalWidth, naturalHeight, width, height } = e.currentTarget;
    setWidth(Number(naturalWidth));
    setHeight(Number(naturalHeight));

    if (aspect) {
      const centeredCrop = centerCrop(
        makeAspectCrop(
          {
            unit: '%',
            width: 90,
          },
          aspect,
          width,
          height
        ),
        width,
        height
      );
      setCrop(centeredCrop);
    }
  }

  function toggleAspect() {
    setAspect((prev) => {
      const newAspect = prev ? null : 16 / 9;

      if (imgRef.current) {
        const { width, height } = imgRef.current;
        const newCrop = centerCrop(
          newAspect
            ? makeAspectCrop(
                {
                  unit: '%',
                  width: crop?.width || 90,
                },
                newAspect,
                width,
                height
              )
            : {
                unit: '%',
                width: crop?.width || 90,
                height: crop?.height || 50,
                x: crop?.x || 0,
                y: crop?.y || 0,
              },
          width,
          height
        );
        setCrop(newCrop);
      }

      return newAspect;
    });
  }

  const updateDimensions = (type: 'width' | 'height', value: string) => {
    const numValue = parseInt(value) || 0;

    if (width && height) {
      if (type === 'width') {
        const newHeight = Math.round(numValue / (width / height));
        setDimensions({
          width: value,
          height: newHeight.toString(),
        });
      } else {
        const newWidth = Math.round(numValue * (width / height));
        setDimensions({
          width: newWidth.toString(),
          height: value,
        });
      }
    }
  };

  const handleCropSave = () => {
    if (!completedCrop) return;

    sendResizedDimensions({
      variables: {
        resizeFileInput: {
          id: selectedMediaId as string,
          resizeOptions: {
            width: Math.trunc(resize.width),
            height: Math.trunc(resize.height),
            top: Math.trunc(resize.top),
            left: Math.trunc(resize.left),
          },
        },
      },
      onCompleted: () => {
        successMessageToast('Image Cropped Successfully.');
        getMediaFileDetails();
      },
      onError: (error) => errorHandler({ error, showToast: true }),
    });
  };

  const handleResize = () => {
    sendResizedDimensions({
      variables: {
        resizeFileInput: {
          id: selectedMediaId as string,
          resizeOptions: {
            width: Math.trunc(Number(dimensions.width)),
          },
        },
      },
      onCompleted: () => {
        successMessageToast('Image Resized Successfully.');
        getMediaFileDetails();
      },
      onError: (error) => errorHandler({ error, showToast: true }),
    });
  };

  if (mediaFileData) {
    return (
      <Modal
        title='Edit Media File'
        centered
        opened={opened}
        size='70%'
        onClose={close}>
        <div className='p-4 flex gap-4 justify-between'>
          <div
            className='w-1/2'
            ref={dimensionRef}>
            {currentImageUrl && !enableCropWindow ? (
              <ReactCrop
                crop={crop || ({} as Crop)}
                onChange={(c) => setCrop(c)}
                onComplete={(c, p) => {
                  setCompletedCrop(c);
                  const percentageWidth = width / 100;
                  const percentageHeight = height / 100;
                  setResize({
                    width: p.width * percentageWidth,
                    height: p.height * percentageHeight,
                    left: p.x * percentageWidth,
                    top: p.y * percentageHeight,
                  });
                }}
                aspect={aspect || undefined}>
                <img
                  ref={imgRef}
                  src={currentImageUrl}
                  alt={mediaFileData.name}
                  onLoad={onImageLoad}
                  className='max-w-full max-h-full rounded-lg'
                />
              </ReactCrop>
            ) : (
              <div className='w-full'>
                <img
                  ref={imgRef}
                  src={currentImageUrl ?? undefined}
                  alt={mediaFileData.name}
                  onLoad={onImageLoad}
                  className='max-w-full max-h-full rounded-lg'
                />
              </div>
            )}
            <div className='flex flex-col gap-2 justify-start'>
              <div className='flex justify-end items-center gap-2 mt-2'>
                <Button
                  color={enableCropWindow ? 'yellow' : 'green'}
                  className='rounded-full'
                  onClick={() => setEnableCropWindow((prev) => !prev)}>
                  <CiCrop className='text-xl font-semibold' />
                </Button>
                <Button
                  color='orange'
                  loading={resizedImageLoading}
                  className='rounded-full'
                  disabled={enableCropWindow}
                  onClick={handleCropSave}>
                  Save Crop
                </Button>
              </div>
              <Button
                variant='light'
                onClick={toggleAspect}>
                {aspect ? 'Disable Aspect Ratio' : 'Enable Aspect Ratio'}
              </Button>
            </div>
          </div>
          <div className='w-1/2 flex flex-col gap-2'>
            <div className='bg-zinc-200 p-4 rounded-lg flex flex-col justify-between h-96 overflow-auto'>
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
                  Filesize: <span className='font-normal'>{filesize(mediaFileData.size, { standard: 'jedec' })}</span>
                </p>
                {completedCrop?.width && resize.width && (
                  <p className='m-0 font-semibold'>
                    Cropped Width:{' '}
                    <span className='font-normal'>{(completedCrop?.width && Math.trunc(resize.width)) || 'N/A'} px</span>
                  </p>
                )}
                {completedCrop?.height && resize.height && (
                  <p className='m-0 font-semibold'>
                    Cropped Height:{' '}
                    <span className='font-normal'>{(completedCrop?.height && Math.trunc(resize.height)) || 'N/A'} px</span>
                  </p>
                )}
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
                          dispatch(setParamsId(id as string));
                        }}
                        className='px-4 py-2 rounded w-full'>
                        Original Image
                      </Button>

                      {mediaFileData.resizeImages.map((resize: any) => {
                        return (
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
                              dispatch(setParamsId(resize.id));
                            }}
                            className='px-4 py-2 rounded w-full'>
                            {resize.name || `Image ${resize.id}`}
                          </Button>
                        );
                      })}
                    </div>
                  </>
                )}
              </div>
            </div>
            <div className='m-0 font-semibold'>
              Resize Image:
              <div className='flex items-center justify-between gap-2'>
                <Input
                  type='number'
                  placeholder='Width'
                  value={dimensions.width}
                  onChange={(e) => updateDimensions('width', e.currentTarget.value)}
                  className='w-1/2'
                />
                <Input
                  type='number'
                  placeholder='Height'
                  value={dimensions.height}
                  onChange={(e) => updateDimensions('height', e.currentTarget.value)}
                  className='w-1/2'
                />
              </div>
              <Button
                color='teal'
                variant='outline'
                className='mt-2'
                onClick={handleResize}>
                Resize
              </Button>
            </div>
          </div>
        </div>
      </Modal>
    );
  } else {
    return null;
  }
}
