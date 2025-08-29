import React, { useEffect, useState } from 'react';
import { Select } from '@mantine/core';
import { useDebouncedValue } from '@mantine/hooks';
import { useLazyQuery } from '@apollo/client';
import { errorHandler } from 'Lib/errorHandler';
import { SelectOption } from '../Types/types';
import { useAppDispatch } from 'Lib/Store/hooks';
import { setAuthorId, updatePostFilterValue } from 'Lib/Store/PostFilter/PostFilter.Slice';
import { GET_LIST_MEMBERSHIP } from 'graphql/workspace/membership/get-list-membership.query';
import { appStore } from 'Lib/appStore';

export default function UserSelect({
  authorId,
  setId,
  storeValueInRedux = false,
  filterId,
}: {
  authorId?: string | null;
  setId: (value: string | null) => void;
  storeValueInRedux?: boolean;
  filterId?: number;
}) {
  const store = appStore.get();
  const dispatch = useAppDispatch();
  const [searchUser, setSearchUser] = useState<string | null>('');
  const [debouncedFilter] = useDebouncedValue(searchUser, 500);
  const [userOptions, setUserOptions] = useState<SelectOption[]>([]);

  const [userList, { loading: fetchingUserList }] = useLazyQuery(GET_LIST_MEMBERSHIP);

  useEffect(() => {
    setSearchUser('');
    userList({
      variables: {
        listMembershipsInput: {
          search: debouncedFilter,
          workspaceId: store.selectedWorkSpace?.id as string,
        },
      },
      onCompleted: (data) => {
        if (!data?.listMemberships.memberships) return;
        const users = data?.listMemberships.memberships.map((membership) => ({
          value: membership.user.id,
          label: membership.user.name ?? `Unknown-${membership.user.id}`,
        }));
        setUserOptions(users);
      },
      onError: (error) => {
        errorHandler({ error, showToast: true });
      },
    });
  }, [debouncedFilter]);

  const handleValueChange = (value: string | null) => {
    setId(value);
    if (storeValueInRedux) {
      dispatch(setAuthorId(value));
      dispatch(updatePostFilterValue({ id: filterId ? filterId : 1, value: 'Author' }));
    }
  };

  return (
    <Select
      label='Choose a User'
      placeholder='Select a user'
      data={userOptions}
      defaultValue={authorId}
      value={authorId}
      onChange={(value) => handleValueChange(value)}
      onSearchChange={() => {
        userList({
          variables: {
            listMembershipsInput: {
              search: debouncedFilter,
              workspaceId: store.selectedWorkSpace?.id as string,
            },
          },
          onError: (error) => {
            errorHandler({ error, showToast: true });
          },
        });
      }}
      searchable
      clearable
      nothingFoundMessage={fetchingUserList ? 'Loading...' : 'No users found'}
    />
  );
}
