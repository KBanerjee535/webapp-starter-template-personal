import { useLazyQuery } from '@apollo/client';
import { Modal } from '@mantine/core';
import { GridRowId } from '@mui/x-data-grid';
import { formatDate } from 'Lib/dateFormatter';
import { GET_FOLDER_QUERY } from 'graphql/folder/get-folder.query';
import React, { useEffect } from 'react';

export default function FolderDetailsModal({
  opened,
  close,
  folderId,
  folderData,
  setFolderData,
}: {
  opened: boolean;
  close: () => void;
  folderId: GridRowId | null;
  folderData?: any;
  setFolderData: (data: any) => void;
}) {
  const [getFolderDetails] = useLazyQuery(GET_FOLDER_QUERY);

  function getFolderDataDetails() {
    getFolderDetails({
      variables: {
        getFolderInput: {
          id: folderId as string,
        },
      },
      onCompleted: (data) => {
        setFolderData(data.getFolder);
      },
      onError: (error) => {
        console.error('Error fetching folder details:', error);
      },
      fetchPolicy: 'no-cache',
    });
  }

  useEffect(() => {
    if (opened) {
      getFolderDataDetails();
    }
  }, [opened]);

  if(folderData){
  return (
    <Modal
      title='Folder Details'
      centered
      opened={opened}
      onClose={close}>
      <div>
        <p>Folder Name: <b>{folderData.name}</b></p>
        <p>Created At: {formatDate(folderData.createdAt)}</p>
        <p>Updated At: {formatDate(folderData.updatedAt)}</p>
      </div>
    </Modal>
  );
  }
}
