import { Button, TextInput } from '@mantine/core';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { workspaceSchema } from 'validators/workspaceSchema';
import { useMutation } from '@apollo/client';
import { CREATE_WORKSPACE } from 'graphql/workspace/create-workspace.mutation';
import { errorHandler } from 'Lib/errorHandler';
import { successMessageToast } from 'Lib/toastMessages';
import { useAppDispatch } from 'Lib/Store/hooks';
import { setCurrentWorkSpace } from 'Lib/Store/Workspace/workspace.slice';
import { AddEditWorkspaceForm } from 'Page/Dashboard/Workspace/Types/types';
import { useNavigate } from 'react-router-dom';
import { workspaceManagementRoute } from 'Page/Dashboard/Workspace/workspace-management-routes';
import { CurrentUserWorkspace } from 'gql/graphql';
import { getCurentUserLogin } from '../Login/currentUserHelper';

export default function CreateWorkspace() {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<AddEditWorkspaceForm>({
    resolver: zodResolver(workspaceSchema),
    defaultValues: {
      name: '',
    },
  });
  const navigate = useNavigate();
  const dispatch = useAppDispatch();
  const [createWorkspace, { loading: createWorkspaceMutationLoading }] = useMutation(CREATE_WORKSPACE);

  const handleWorkspaceCreation = (formData: AddEditWorkspaceForm) => {
    createWorkspace({
      variables: {
        createWorkspaceInput: { name: formData.name },
      },
      onCompleted: async (data) => {
        reset();
        dispatch(
          setCurrentWorkSpace({
            id: data.createWorkspace.id,
            name: formData.name,
          } as CurrentUserWorkspace)
        );
        await getCurentUserLogin();
        successMessageToast('Workspace created successfully');
        navigate(workspaceManagementRoute.worksapceManagementList.path);
      },
      onError: (error) => {
        errorHandler({ error, showToast: true });
      },
    });
  };

  return (
    <div className=' h-screen flex justify-center items-center bg-gray-100 bg-opacity-5 '>
      <div className=' w-full md:w-1/2 xl:w-1/3 xl:p-8 p-4 bg-white rounded-lg shadow-lg m-2  '>
        <h2 className=' text-blue-900'>Create Workspace</h2>

        <p className=' text-gray-700 text-xs font-semibold mt-0 mb-4'>
          Completion of this step is essential to proceed with the application. Create your workspace here.
        </p>

        <form
          onSubmit={handleSubmit(handleWorkspaceCreation)}
          className='flex justify-center flex-col gap-4 '>
          <TextInput
            label='Name'
            placeholder='Enter the name of your new workspace'
            error={errors.name?.message}
            {...register('name', {
              onChange: (e) => (e.target.value = e.target.value.trimStart()),
            })}
          />

          <Button
            type='submit'
            variant='filled'
            disabled={!!Object.values(errors).length}
            className='ms-auto'
            loading={createWorkspaceMutationLoading}
            loaderProps={{ type: 'dots' }}>
            Create
          </Button>
        </form>
      </div>
    </div>
  );
}
