import React, { useEffect, useMemo, useRef } from 'react';
import { Button, Divider, Select } from '@mantine/core';
import { Order, OrderByField } from 'gql/graphql';
import { FaLongArrowAltDown, FaLongArrowAltUp } from 'react-icons/fa';
import { RxCross2 } from 'react-icons/rx';
import { FaPlus } from 'react-icons/fa6';
import { IoClose } from 'react-icons/io5';
import UserSelect from '../SelectUserComponent/SelectUserComponent';
import { useAppDispatch, useAppSelector } from 'Lib/Store/hooks';
import { RootState } from 'Lib/Store/Store';
import {
  addPostFilter,
  removePostFilter,
  resetPostFilter,
  setAuthorId,
  setFilterCount,
  setFromStash,
  setOrderBy,
  setFilterByField,
  updatePostFilterValue,
  setSortByField,
} from 'Lib/Store/PostFilter/PostFilter.Slice';

export default function FilterPostComponent({ setShowFilterDropdown }: { setShowFilterDropdown: (value: boolean) => void }) {
  const dispatch = useAppDispatch();
  const filters = useAppSelector((state: RootState) => state.postFilter.filters);
  const storedAuthorId = useAppSelector((state: RootState) => state.postFilter.authorId);
  const orderBy = useAppSelector((state: RootState) => state.postFilter.orderBy);
  const sortByField = useAppSelector((state: RootState) => state.postFilter.sortByField);

  const dropdownRef = useRef<HTMLDivElement>(null);

  const handleOutsideClick = (event: MouseEvent) => {
    if (
      dropdownRef.current &&
      !dropdownRef.current.contains(event.target as Node) &&
      !Array.from(document.querySelectorAll('.mantine-Select-dropdown')).some((dropdown) =>
        dropdown.contains(event.target as Node)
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

  const allFilterOptions = ['Author', 'From Trash', 'Published'];

  const allSortOptions = [
    {
      value: 'authorId',
      label: 'Author',
    },
    {
      value: 'title',
      label: 'Title',
    },
  ];

  const filterOptions = useMemo(() => {
    return allFilterOptions.filter((option) => !filters.some((filter) => filter.value === option));
  }, [filters]);

  const handleAddFilter = () => {
    dispatch(addPostFilter());
  };

  const handleUpdateFilterValue = (id: number, value: string | null) => {
    dispatch(updatePostFilterValue({ id, value }));
  };

  const handleRemoveFilter = (id: number) => {
    dispatch(removePostFilter(id));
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
      case 'Author':
        dispatch(setFilterByField(OrderByField.AuthorId));
        return (
          <div>
            <UserSelect
              authorId={storedAuthorId}
              setId={(value) => {
                dispatch(setAuthorId(value as string | null));
                dispatch(
                  updatePostFilterValue({
                    id: filterId,
                    value: 'Author',
                  })
                );
              }}
              storeValueInRedux={true}
              filterId={filterId}
            />
          </div>
        );
      case 'From Trash': {
        dispatch(setFromStash(true));
        dispatch(
          updatePostFilterValue({
            id: filterId,
            value: 'From Trash',
          })
        );
        break;
      }
      case 'Published':
        dispatch(setFilterByField(OrderByField.Published));
        return (
          <div className='flex items-center gap-2'>
            <Button
              variant='subtle'
              color='orange'
              className={`${orderBy === Order.Asc && 'bg-orange-100'}`}
              onClick={() => {
                dispatch(setOrderBy(Order.Asc));
                dispatch(
                  updatePostFilterValue({
                    id: filterId,
                    value: 'Published',
                  })
                );
              }}>
              Drafts
            </Button>
            <Button
              variant='subtle'
              color='green'
              className={`${orderBy === Order.Desc && 'bg-green-100'}`}
              onClick={() => {
                dispatch(setOrderBy(Order.Desc));
                dispatch(
                  updatePostFilterValue({
                    id: filterId,
                    value: 'Published',
                  })
                );
              }}>
              Published
            </Button>
            <Button
              variant='subtle'
              color='red'
              onClick={() => {
                dispatch(resetPostFilter('orderBy'));
                dispatch(
                  updatePostFilterValue({
                    id: filterId,
                    value: 'Published',
                  })
                );
              }}>
              Reset
            </Button>
          </div>
        );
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
      className='absolute left-0 top-10 z-10 bg-white p-4 border border-zinc-500 rounded-lg'>
      <div>
        <div>
          <p className='p-0 m-0'>Sort By</p>
          <Select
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
        const combinedOptions = filter.value ? [...filterOptions, filter.value] : filterOptions;
        return (
          <div key={index}>
            <div className='flex items-start justify-between'>
              <Select
                placeholder='Select Column'
                data={combinedOptions}
                value={filter.value}
                onChange={(value) => {
                  handleUpdateFilterValue(filter.id, value);
                }}
                className='mb-4'
                onClear={() => {
                  if (filter.value === 'Author') {
                    dispatch(resetPostFilter('authorId'));
                  } else if (filter.value === 'From Trash') {
                    dispatch(resetPostFilter('fromStash'));
                  } else if (filter.value === 'Published') {
                    dispatch(resetPostFilter('orderBy'));
                  }
                }}
                clearable
              />
              {filters.length > 1 && (
                <Button
                  variant='subtle'
                  className='hover:bg-red-600 text-red-600 hover:text-white'
                  onClick={() => {
                    if (filter.value === 'Author') {
                      dispatch(resetPostFilter('authorId'));
                    } else if (filter.value === 'From Trash') {
                      dispatch(resetPostFilter('fromStash'));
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
            variant='outline'
            color='green'
            className='mt-4'
            onClick={handleAddFilter}>
            <FaPlus />
            <span className='ml-2'>Add Filter</span>
          </Button>
        )}
        <Button
          variant='outline'
          color='red'
          className='mt-4'
          onClick={() => dispatch(resetPostFilter())}>
          <IoClose />
          <span className='ml-2'>Remove All</span>
        </Button>
      </div>
    </div>
  );
}
