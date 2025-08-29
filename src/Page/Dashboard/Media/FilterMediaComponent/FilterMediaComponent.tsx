import { Button, Divider, Select } from '@mantine/core';
import React, { useEffect, useMemo, useRef } from 'react';
import { IoClose } from 'react-icons/io5';
import { FaPlus } from 'react-icons/fa6';
import { RxCross2 } from 'react-icons/rx';
import { FaLongArrowAltDown, FaLongArrowAltUp } from 'react-icons/fa';

import { RootState } from 'Lib/Store/Store';
import { useAppDispatch, useAppSelector } from 'Lib/Store/hooks';
import {
  addMediaFilter,
  removeMediaFilter,
  resetMediaFilter,
  setFilterCount,
  setFromStash,
  setOrderBy,
  setSortByField,
  updateMediaFilterValue,
} from 'Lib/Store/MediaFilter/MediaFilter.Slice';
import { MediaOrderByField, Order } from 'gql/graphql';

export default function FilterMediaComponent({
  setShowFilterDropdown,
}: {
  setShowFilterDropdown: (value: any) => void;
}) {
  const dispatch = useAppDispatch();

  const filters = useAppSelector(
    (state: RootState) => state.mediaFilter.filters
  );
  const sortByField = useAppSelector(
    (state: RootState) => state.mediaFilter.sortByField
  );

  const dropdownRef = useRef<HTMLDivElement>(null);

  const handleOutsideClick = (event: MouseEvent) => {
    if (
      dropdownRef.current &&
      !dropdownRef.current.contains(event.target as Node) &&
      !Array.from(document.querySelectorAll('.mantine-Select-dropdown')).some(
        (dropdown) => dropdown.contains(event.target as Node)
      )
    ) {
      setShowFilterDropdown(false);
    }
  };

  useEffect(() => {
    document.addEventListener('mousedown', handleOutsideClick);
    return () => {
      document.removeEventListener('mousedown', handleOutsideClick);
    };
  }, []);

  const allFilterOptions = ['From Trash'];

  const allSortOptions = [
    {
      value: MediaOrderByField.CreatedAt,
      label: 'Created At',
    },
    {
      value: MediaOrderByField.UpdatedAt,
      label: 'Updated At',
    },
    {
      value: MediaOrderByField.Size,
      label: 'Size',
    },
  ];

  const filterOptions = useMemo(() => {
    return allFilterOptions.filter(
      (option) => !filters.some((filter) => filter.value === option)
    );
  }, [filters]);

  const handleAddFilter = () => {
    dispatch(addMediaFilter());
  };

  const handleUpdateFilterValue = (id: number, value: string | null) => {
    dispatch(updateMediaFilterValue({ id, value }));
  };

  const handleRemoveFilter = (id: number) => {
    dispatch(removeMediaFilter(id));
  };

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

  const renderConditionalContent = (filterId: number, value: string | null) => {
    switch (value) {
      case 'From Trash': {
        dispatch(setFromStash(true));
        dispatch(
          updateMediaFilterValue({
            id: filterId,
            value: 'From Trash',
          })
        );
        break;
      }
      default:
        return null;
    }
  };

  useEffect(() => {
    dispatch(setFilterCount(filters.length));
  }, [filters]);

  return (
    <div
      ref={dropdownRef}
      className='absolute left-28 top-12 z-10 bg-white p-4 border border-zinc-500 rounded-lg'>
      <div>
        <div>
          <p className='p-0 m-0'>Sort By</p>
          <Select
            data-testid="sort-by-select"
            placeholder='Select Column'
            data={allSortOptions}
            value={sortByField}
            onChange={(value: any) => {
              dispatch(setSortByField(value));
            }}
          />
        </div>
        <div className='flex gap-2 mt-2 mb-4'>
          {orderByFilter.map((orderBy, index) => (
            <Button
              data-testid="set-order"
              key={index}
              className='bg-transparent text-black font-light hover:bg-transparent hover:text-black flex items-center border border-zinc-400'
              onClick={() => dispatch(setOrderBy(orderBy.orderBy))}>
              {orderBy.icon}
              <span className='ml-1'>{orderBy.text}</span>
            </Button>
          ))}
        </div>
      </div>
      <Divider className='my-2' />
      <p className='p-0 m-0'>Filter By</p>
      {filters.map((filter, index) => {
        const combinedOptions = filter.value
          ? [...filterOptions, filter.value]
          : filterOptions;

        return (
          <div key={index}>
            <div className='flex items-start justify-between'>
              <Select
                data-testid="filter-select"
                placeholder='Select Column'
                data={combinedOptions}
                value={filter.value}
                onChange={(value) => {
                  handleUpdateFilterValue(filter.id, value);
                }}
                className='mb-4'
                onClear={() => {
                  if (filter.value === 'From Trash') {
                    dispatch(resetMediaFilter('fromStash'));
                  }
                }}
                clearable
              />
              {filters.length > 1 && (
                <Button
                  variant='subtle'
                  className='hover:bg-red-600 text-red-600 hover:text-white'
                  onClick={() => {
                    if (filter.value === 'From Trash') {
                      dispatch(resetMediaFilter('fromStash'));
                      handleRemoveFilter(filter.id);
                    }
                    return handleRemoveFilter(filter.id);
                  }}>
                  <IoClose className='text-lg' />
                </Button>
              )}
            </div>
            {renderConditionalContent(filter.id, filter.value)}
            <Divider
              variant='dashed'
              className='my-4'
              color='gray'
            />
          </div>
        );
      })}
      <div className='flex items-center justify-end gap-4'>
        {filterOptions.length > 0 && (
          <Button
            data-testid="add-filter"
            variant='outline'
            color='green'
            className='mt-4'
            onClick={handleAddFilter}>
            <FaPlus />
            <span className='ml-2'>Add Filter</span>
          </Button>
        )}
        <Button
          data-testid="remove-all"
          variant='outline'
          color='red'
          className='mt-4'
          onClick={() => dispatch(resetMediaFilter())}>
          <IoClose />
          <span className='ml-2'>Remove All</span>
        </Button>
      </div>
    </div>
  );
}
