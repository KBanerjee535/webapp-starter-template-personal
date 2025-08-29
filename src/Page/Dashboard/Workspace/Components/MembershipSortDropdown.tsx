import { Button, ComboboxItem, Select } from '@mantine/core';
import { RootState } from 'Lib/Store/Store';
import { useAppDispatch, useAppSelector } from 'Lib/Store/hooks';
import { MembershipListOrderByField, Order } from 'gql/graphql';
import { useEffect, useRef, useState } from 'react';
import { FaLongArrowAltDown, FaLongArrowAltUp } from 'react-icons/fa';
import { RxCross2 } from 'react-icons/rx';
import { handleResetingFields } from '../Types/types';
import {
  setOrderBy,
  setOrderByField,
} from 'Lib/Store/Membership/Membership.slice';

export const MembershipSortDropdown = ({
  setShowMembershipSortBy,
}: {
  setShowMembershipSortBy: (value: boolean) => void;
}) => {
  const dispatch = useAppDispatch();
  const dropdownRef = useRef<HTMLDivElement>(null);
  const [value, setValue] = useState<ComboboxItem | null>(null);
  const { orderBy: sortBy, orderByField } = useAppSelector(
    (state: RootState) => state.membership
  );

  const orderByFilter = [
    {
      orderBy: Order.Desc,
      icon: <FaLongArrowAltDown />,
      text: 'Desc',
    },
    {
      orderBy: Order.Asc,
      icon: <FaLongArrowAltUp />,
      text: 'Asc',
    },
    {
      orderBy: null,
      icon: <RxCross2 />,
      text: 'Reset',
    },
  ];

  const handleResetFields = (orderBy: handleResetingFields) => {
    dispatch(setOrderBy(orderBy.orderBy));
    if (!orderBy.orderBy) {
      dispatch(setOrderByField(null));
      setValue(null);
    }
  };

  const handleOutsideClick = (event: MouseEvent) => {
    if (
      dropdownRef.current &&
      !dropdownRef.current.contains(event.target as Node) &&
      !Array.from(document.querySelectorAll('.mantine-Select-dropdown')).some(
        (dropdown) => dropdown.contains(event.target as Node)
      )
    ) {
      setShowMembershipSortBy(false);
    }
  };

  useEffect(() => {
    document.addEventListener('mousedown', handleOutsideClick);
    return () => {
      document.removeEventListener('mousedown', handleOutsideClick);
    };
  }, []);

  return (
    <div
      ref={dropdownRef}
      className='absolute top-12 -right-20 z-10 bg-white p-4 border border-zinc-500 rounded-lg flex flex-col gap-5'>
      <Select
        label='Choose Field'
        placeholder='Select Feild'
        value={orderByField && orderByField}
        data={Object.values(MembershipListOrderByField)}
        searchable
        nothingFoundMessage='Not found'
        onChange={(value, option) => {
          setValue(option);
          dispatch(setOrderBy(Order.Desc));
          if (value === MembershipListOrderByField.CreatedAt)
            dispatch(setOrderByField(MembershipListOrderByField.CreatedAt));
          else if (value === MembershipListOrderByField.IsAccepted)
            dispatch(setOrderByField(MembershipListOrderByField.IsAccepted));
          else if (value === MembershipListOrderByField.IsOwner)
            dispatch(setOrderByField(MembershipListOrderByField.IsOwner));
        }}
      />
      {(value || sortBy) && (
        <div className=' flex justify-start gap-2 my-2 items-center'>
          {orderByFilter.map((orderBy, index) => (
            <Button
              variant={sortBy === orderBy.orderBy ? 'filled' : 'outline'}
              size='compact-md'
              className=' text-xs'
              key={index}
              onClick={() => handleResetFields(orderBy)}>
              {orderBy.icon}
              <span className='ml-2'>{orderBy.text}</span>
            </Button>
          ))}
        </div>
      )}
    </div>
  );
};
