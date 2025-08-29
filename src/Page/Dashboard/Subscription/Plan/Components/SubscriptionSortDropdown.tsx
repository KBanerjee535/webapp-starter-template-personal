import { Button, ComboboxItem, Select } from '@mantine/core';
import { RootState } from 'Lib/Store/Store';
import { useAppDispatch, useAppSelector } from 'Lib/Store/hooks';
import { Order, SubscriptionPlanOrderByField } from 'gql/graphql';
import { ReactNode, useEffect, useRef, useState } from 'react';
import { FaLongArrowAltDown, FaLongArrowAltUp } from 'react-icons/fa';
import { RxCross2 } from 'react-icons/rx';
import { setOrderBy, setOrderByField } from 'Lib/Store/Subscription/Subscription.slice';

const SubscriptionSortDropdown = ({ setShowSortDropdown }: { setShowSortDropdown: (value: boolean) => void }) => {
  const dispatch = useAppDispatch();
  const dropdownRef = useRef<HTMLDivElement>(null);
  const [value, setValue] = useState<ComboboxItem | null>(null);
  const { orderBy: sortBy, orderByField } = useAppSelector((state: RootState) => state.subscription.subscriptionPlanFilter);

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

  const handleResetFields = (orderBy: { orderBy: Order | null; icon: ReactNode; text: string }) => {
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
      !Array.from(document.querySelectorAll('.mantine-Select-dropdown')).some((dropdown) =>
        dropdown.contains(event.target as Node)
      )
    ) {
      setShowSortDropdown(false);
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
      className=' absolute z-10 bg-white p-4 border border-zinc-500 rounded-lg flex flex-col gap-5 my-2 w-64'>
      <Select
        data-testid='subscription-sort-dropdown'
        label='Choose Field'
        placeholder='Select Feild'
        value={orderByField && orderByField}
        data={Object.values(SubscriptionPlanOrderByField)}
        searchable
        nothingFoundMessage='Not found'
        onChange={(value, option) => {
          setValue(option);
          dispatch(setOrderBy(Order.Desc));
          if (value === SubscriptionPlanOrderByField.CreatedAt) dispatch(setOrderByField(SubscriptionPlanOrderByField.CreatedAt));
          else if (value === SubscriptionPlanOrderByField.Name) dispatch(setOrderByField(SubscriptionPlanOrderByField.Name));
          else if (value === SubscriptionPlanOrderByField.Price) dispatch(setOrderByField(SubscriptionPlanOrderByField.Price));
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

export default SubscriptionSortDropdown;
