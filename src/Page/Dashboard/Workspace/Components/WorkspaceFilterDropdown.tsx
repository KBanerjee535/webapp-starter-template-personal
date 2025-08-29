import { useEffect, useMemo, useRef } from 'react';
import { Button, Select } from '@mantine/core';
import { useAppDispatch, useAppSelector } from 'Lib/Store/hooks';
import { RootState } from 'Lib/Store/Store';
import { FaPlus } from 'react-icons/fa6';
import { IoClose } from 'react-icons/io5';
import {
  addFilter,
  removeFilter,
  resetFilter,
  setFilterCount,
  setFromStash,
  updateFilterValue,
} from 'Lib/Store/Workspace/workspace.slice';

export default function WorkspaceFilterDropdown({
  setShowFilterDropdown,
}: {
  setShowFilterDropdown: (value: boolean) => void;
}) {
  const dispatch = useAppDispatch();
  const dropdownRef = useRef<HTMLDivElement>(null);
  const { filters } = useAppSelector(
    (state: RootState) => state.workspace.workspaceFilters
  );
  const allFilterOptions = ['From Trash'];
  const filterOptions = useMemo(() => {
    return allFilterOptions.filter(
      (option) => !filters.some((filter) => filter.value === option)
    );
  }, [filters]);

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

  const renderConditionalContent = (filterId: number, value: string | null) => {
    switch (value) {
      case 'From Trash': {
        dispatch(setFromStash(true));
        dispatch(
          updateFilterValue({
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

  const handleRemoveFilter = (id: number) => {
    dispatch(removeFilter(id));
  };

  useEffect(() => {
    document.addEventListener('mousedown', handleOutsideClick);
    return () => {
      document.removeEventListener('mousedown', handleOutsideClick);
    };
  }, []);

  useEffect(() => {
    dispatch(setFilterCount(filters.length));
  }, [filters]);

  return (
    <div
      ref={dropdownRef}
      className='absolute top-12 -right-4 z-10 bg-white p-4 border border-zinc-500 rounded-lg flex flex-col gap-5'>
      <div>
        <div className=' flex gap-2 mb-5'>
          <Button
            data-testid="remove-all-filters"
            color='red'
            variant='outline'
            size='compact-md'
            className=' text-xs'
            onClick={() => dispatch(resetFilter())}>
            <IoClose />
            <span className='ml-2'>Remove All</span>
          </Button>
          {filterOptions.length > 0 && (
            <Button
              data-testid="add-new-filter"
              color='green'
              variant='outline'
              size='compact-md'
              className=' text-xs'
              onClick={() => {
                dispatch(addFilter());
              }}>
              <FaPlus />
              <span className='ml-2'>Add New</span>
            </Button>
          )}
        </div>

        {filters.map((filter, index) => {
          const combinedOptions = filter.value
            ? [...filterOptions, filter.value]
            : filterOptions;

          return (
            <div
              key={index}
              className='bg-blue-50 p-2 rounded-md my-3'>
              <div className='flex items-start justify-between '>
                <Select
                  data-testid="select-field"
                  label={`Choose Field`}
                  placeholder='Select Field'
                  data={combinedOptions}
                  value={filter.value}
                  onChange={(value) => {
                    dispatch(updateFilterValue({ id: filter.id, value }));
                    renderConditionalContent(filter.id, value);
                  }}
                  className='mb-4'
                  onClear={() => {
                    if (filter.value === 'From Trash') {
                      dispatch(resetFilter('fromStash'));
                    }
                  }}
                  clearable
                />
                {filters.length > 1 && (
                  <button
                    className=' text-red-600 hover:text-red-600 bg-transparent hover:cursor-pointer'
                    onClick={() => {
                      if (filter.value === 'From Trash') {
                        dispatch(resetFilter('fromStash'));
                        handleRemoveFilter(filter.id);
                      }
                      return handleRemoveFilter(filter.id);
                    }}>
                    <IoClose className='text-lg' />
                  </button>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
