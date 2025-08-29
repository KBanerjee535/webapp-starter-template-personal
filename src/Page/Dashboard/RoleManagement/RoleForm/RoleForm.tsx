import React, { useEffect, useState } from 'react';
import { Button, Textarea, TextInput } from '@mantine/core';
import { IoMdCheckmark } from 'react-icons/io';
import { z } from 'zod';
import { SubmitHandler, useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { useLazyQuery, useMutation, useQuery } from '@apollo/client';
import { roleManagementRoute } from '../role-management-route';
import { useLocation, useNavigate } from 'react-router-dom';
import { roleSchema } from 'validators/roleSchema';
import { errorHandler } from 'Lib/errorHandler';
import { Accordion, Checkbox } from '@mantine/core';
import { errorMessageToast, successMessageToast } from 'Lib/toastMessages';
import { GET_ROLE_QUERY } from 'graphql/roles/get-role.query';
import { UPDATE_ROLE_MUTATION } from 'graphql/roles/update-role.mutation';
import { ADD_ROLE_MUTATION } from 'graphql/roles/add-role.mutation';
import { GET_PRIVILEGES } from 'graphql/roles/list-privilege.query';

type RoleFormSchema = z.infer<typeof roleSchema>;

export default function RoleForm() {
  const {
    register,
    handleSubmit,
    setValue,
    formState: { errors },
  } = useForm<RoleFormSchema>({ resolver: zodResolver(roleSchema) });

  const location = useLocation();
  const navigate = useNavigate();
  const roleId = location.state?.roleId;
  const [expandedGroups, setExpandedGroups] = useState<string[]>([]);
  const [checkedPrivileges, setCheckedPrivileges] = React.useState<Record<string, string[]>>({});
  const [createdprivileges, setCreatedprivileges] = React.useState<Record<string, string[]>>({});
  const [removedprivileges, setRemovedPrivilage] = React.useState<Record<string, string[]>>({});

  const [addItem] = useMutation(ADD_ROLE_MUTATION);
  const [updateRole] = useMutation(UPDATE_ROLE_MUTATION);
  const [getRole, { data: roleMutationData }] = useLazyQuery(GET_ROLE_QUERY);
  const { data } = useQuery(GET_PRIVILEGES, { onError: (error) => errorHandler({ error, showToast: true }) });

  const handleCheckboxChange = (group: string, id: string) => {
    setCheckedPrivileges((prevState) => {
      const groupState = prevState[group] || [];
      const isChecked = groupState.includes(id);

      const updatedGroup = isChecked ? groupState.filter((item) => item !== id) : [...groupState, id];

      setCreatedprivileges((prevCreated) => {
        const createdGroup = prevCreated[group] || [];
        const isExisting = roleMutationData?.getRole.privilege.filter((privilage) => privilage.id === id);

        if (isChecked) return { ...prevCreated, [group]: createdGroup.filter((item) => item !== id) };
        else if (!isExisting?.length)
          return { ...prevCreated, [group]: createdGroup.includes(id) ? createdGroup : [...createdGroup, id] };
        else return { ...prevCreated };
      });

      setRemovedPrivilage((prevRemoved) => {
        const removedGroup = prevRemoved[group] || [];
        if (isChecked) return { ...prevRemoved, [group]: removedGroup.includes(id) ? removedGroup : [...removedGroup, id] };
        else return { ...prevRemoved, [group]: removedGroup.filter((item) => item !== id) };
      });

      return {
        ...prevState,
        [group]: updatedGroup,
      };
    });
  };

  const handleSelectAllChange = (group: string) => {
    const isAllSelected =
      checkedPrivileges[group]?.length ===
      (data?.listBasePrivilege.privilege.filter((privilege: any) => privilege.group === group).length || 0);

    const groupPrivileges =
      data?.listBasePrivilege.privilege
        .filter((privilege: any) => privilege.group === group)
        .map((privilege: any) => privilege.id) || [];

    setCheckedPrivileges((prevState) => ({ ...prevState, [group]: isAllSelected ? [] : groupPrivileges }));

    setCreatedprivileges((prevCreated) => {
      const createdGroup = prevCreated[group] || [];
      if (isAllSelected) return { ...prevCreated, [group]: createdGroup.filter((id) => !groupPrivileges.includes(id)) };
      else
        return {
          ...prevCreated,
          [group]: [
            ...createdGroup,
            ...groupPrivileges.filter((id) => !roleMutationData?.getRole.privilege.some((privilege) => privilege.id === id)),
          ],
        };
    });

    setRemovedPrivilage((prevRemoved) => {
      const removedGroup = prevRemoved[group] || [];
      if (isAllSelected)
        return { ...prevRemoved, [group]: [...removedGroup, ...groupPrivileges.filter((id) => !removedGroup.includes(id))] };
      else return { ...prevRemoved, [group]: removedGroup.filter((id) => !groupPrivileges.includes(id)) };
    });
  };

  useEffect(() => {
    let groupedPrivileges: Record<string, string[]> = {};
    if (data) {
      groupedPrivileges = data?.listBasePrivilege.privilege.reduce((acc, privilege) => {
        const { group } = privilege;
        if (!acc[group]) acc[privilege.group] = [];
        return acc;
      }, {} as Record<string, string[]>);
      roleId
        ? getRole({
            variables: {
              roleGetInput: {
                id: roleId,
              },
            },
            onCompleted: (d) => {
              setValue('title', d.getRole.title);
              setValue('description', d.getRole.description || '');
              d.getRole.privilege.map((privilage) => groupedPrivileges[privilage.group].push(privilage.id));
              setCheckedPrivileges(groupedPrivileges);
            },
            onError: (error) => errorHandler({ error, showToast: true }),
          })
        : setCheckedPrivileges(groupedPrivileges);
    }
  }, [roleId, data]);

  const onSubmit: SubmitHandler<RoleFormSchema> = (data) => {
    if (roleId) {
      updateRole({
        variables: {
          roleUpdateInput: {
            id: roleId,
            description: data.description,
            title: data.title,
            createPrivileges: Object.values(createdprivileges).flat(),
            removePrivileges: Object.values(removedprivileges).flat(),
          },
        },
        onCompleted: () => successMessageToast('Role edited successfully!'),
        onError: (error) => errorHandler({ error, showToast: true }),
      });
    } else {
      Object.values(checkedPrivileges).flat().length > 0
        ? addItem({
            variables: { roleCreateInput: { ...data, privileges: Object.values(checkedPrivileges).flat() } },
            onCompleted: () => {
              navigate(roleManagementRoute.roleManagementList.path);
              successMessageToast('Role added successfully!');
            },
            onError: (error) => errorHandler({ error, showToast: true }),
          })
        : errorMessageToast('Atleast one user permission required.');
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <div className='flex justify-between items-end'>
        <div className=' font-bold text-2xl my-4'>{roleId ? 'Edit Role' : 'Add New Role'}</div>
        <Button
          data-testid='create-role'
          leftSection={<IoMdCheckmark />}
          variant='filled'
          type='submit'
          className='w-40 '>
          {roleId ? 'Update' : 'Create'}
        </Button>
      </div>

      <div className=' xl:px-6 xl:py-8 p-2 space-y-8 my-4 rounded-lg'>
        <div className=' font-bold text-lg my-2 text-blue-600'>Role Details</div>
        <div className=' flex md:flex-row flex-col justify-between items-start gap-6'>
          <TextInput
            data-testid='role-name'
            label='Name'
            placeholder='Enter role name'
            withAsterisk
            {...register('title')}
            error={errors.title?.message}
            className=' w-full'
            classNames={{
              label: 'text-sm text-black font-bold',
            }}
          />
          <Textarea
            data-testid='role-description'
            label='Description'
            placeholder='Enter role description'
            autosize
            {...register('description')}
            error={errors.description?.message}
            minRows={3}
            className=' w-full'
            classNames={{
              label: 'text-sm text-black font-bold my-1',
            }}
          />
        </div>
        <div className='flex md:flex-row flex-col justify-between items-start w-full'>
          <div className=' font-bold text-lg my-2 text-blue-600 '>Permissions Set</div>
          <Button
            data-testid='expand-collapse-button'
            variant={expandedGroups ? 'filled' : 'outline'}
            onClick={() => {
              expandedGroups.length ? setExpandedGroups([]) : setExpandedGroups(Object.keys(checkedPrivileges));
            }}>
            {expandedGroups.length ? 'Collapse All' : 'Expand All'}
          </Button>
        </div>

        <Accordion
          value={expandedGroups}
          onChange={setExpandedGroups}
          multiple>
          {Object.keys(checkedPrivileges).map((group) => (
            <Accordion.Item
              key={group}
              value={group}>
              <Accordion.Control data-testid={group}>
                <div className='flex items-center justify-between'>
                  <span className='text-sm text-black font-bold'>{group}</span>
                  <Checkbox
                    data-testid={`${group}-Selectall`}
                    className=' mr-8'
                    label='Select All'
                    checked={
                      checkedPrivileges[group]?.length ===
                      data?.listBasePrivilege.privilege.filter((privilege: any) => privilege.group === group).length
                    }
                    onClick={(e) => {
                      e.stopPropagation();
                      handleSelectAllChange(group);
                    }}
                    classNames={{
                      label: 'font-medium text-gray-950',
                      input: 'checked:bg-blue-500 checked:border-blue-500 hover:cursor-pointer',
                    }}
                  />
                </div>
              </Accordion.Control>

              <Accordion.Panel>
                <div className='grid grid-cols-2 gap-y-4 px-4 mt-4'>
                  {data?.listBasePrivilege.privilege
                    .filter((privilege: any) => privilege.group === group)
                    .map((privilege: any) => (
                      <Checkbox
                        data-testid={`${group}-${privilege.name}`}
                        key={privilege.id}
                        label={privilege.name.toLowerCase().replace(/\b\w/g, (char: string) => char.toUpperCase())}
                        checked={checkedPrivileges[group]?.includes(privilege.id)}
                        onChange={() => handleCheckboxChange(group, privilege.id)}
                        classNames={{
                          label: 'font-medium text-gray-950',
                          input: 'checked:bg-blue-500 checked:border-blue-500',
                        }}
                      />
                    ))}
                </div>
              </Accordion.Panel>
            </Accordion.Item>
          ))}
        </Accordion>
      </div>
    </form>
  );
}
