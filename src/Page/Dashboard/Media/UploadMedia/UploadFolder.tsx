import { ApolloQueryResult, useMutation, useLazyQuery } from '@apollo/client';
import { useForm, Controller } from 'react-hook-form';
import { Modal, TextInput, Button, Group, Stack, Select } from '@mantine/core';
import { CreateFolderInput, GetFolderQuery, ListFolderQuery } from 'gql/graphql';

import { errorHandler } from 'Lib/errorHandler';
import { CREATE_FOLDER_MUTATION } from 'graphql/folder/create-folder.mutation';
import { successMessageToast } from 'Lib/toastMessages';
import { LIST_FOLDER_QUERY } from 'graphql/folder/list-folder.query';
import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';

interface FormValues {
  name: string;
  hasParent: boolean;
  parentId: string | null;
  selectedFolder: string | null;
}

export default function UploadFolder({
  opened,
  close,
  refetch,
  defaultParentId,
}: {
  opened: boolean;
  close: () => void;
  availableParentFolders?: Array<{ id: string; name: string }>;
  defaultParentId?: string | null;
  refetch: () => Promise<ApolloQueryResult<ListFolderQuery | GetFolderQuery>>;
}) {
  const [folderListData, setFolderListData] = useState<{ name: string; id: string }[]>();

  const { id } = useParams();

  const {
    control,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<FormValues>({
    defaultValues: {
      name: 'New Folder',
      selectedFolder: defaultParentId || null,
    },
  });

  const [createFolder, { loading: createFolderMutationLoading }] = useMutation(CREATE_FOLDER_MUTATION);

  const onSubmit = (data: FormValues) => {
    const createFolderInput: CreateFolderInput = {
      name: data.name.trim(),
      parentId: id,
    };

    createFolder({
      variables: {
        createFolderInput,
      },
      onCompleted: () => {
        reset();
        close();
        successMessageToast('Folder created successfully');
        refetch();
      },
      onError: (error) => {
        errorHandler({ error, showToast: true });
      },
    });
  };

  const [getFolderListData] = useLazyQuery(LIST_FOLDER_QUERY, {
    variables: {
      listFolderInput: {
        name: '',
      },
    },
    onCompleted: (data) => {
      const simplifiedFolders = data.listFolder.folders.map((folder) => ({
        name: folder.name,
        id: folder.id,
      }));
      setFolderListData(simplifiedFolders);
    },
    onError: (error) => {
      errorHandler({ error, showToast: true });
    },
    fetchPolicy: 'no-cache',
  });

  useEffect(() => {
    if (opened) {
      getFolderListData();
    }
  }, [opened]);

  return (
    <div>
      <Modal
        title='Create Folder'
        size='xl'
        opened={opened}
        onClose={close}>
        <form onSubmit={handleSubmit(onSubmit)}>
          <Stack>
            <Controller
              name='name'
              control={control}
              rules={{ required: 'Folder name is required' }}
              render={({ field }) => (
                <TextInput
                  required
                  label='Folder Name'
                  placeholder='Enter folder name'
                  error={errors.name?.message}
                  {...field}
                />
              )}
            />

            {!id && (
              <Controller
                name='selectedFolder'
                control={control}
                render={({ field: { value, onChange } }) => {
                  const handleChange = (newValue: string | null) => {
                    onChange(newValue);
                  };

                  return (
                    <Select
                      label='Select from Existing Folders'
                      placeholder='Choose a folder as template'
                      data={
                        folderListData?.map((folder) => ({
                          value: folder.id,
                          label: folder.name,
                        })) || []
                      }
                      value={value || ''}
                      onChange={handleChange}
                      searchable
                      clearable
                    />
                  );
                }}
              />
            )}

            <Group mt='md'>
              <Button
                variant='outline'
                onClick={close}>
                Cancel
              </Button>
              <Button
                type='submit'
                loading={createFolderMutationLoading}>
                Create Folder
              </Button>
            </Group>
          </Stack>
        </form>
      </Modal>
    </div>
  );
}
