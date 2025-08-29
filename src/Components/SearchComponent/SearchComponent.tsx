import { TextInput } from '@mantine/core';
import { IoClose, IoSearch } from 'react-icons/io5';

export default function SearchComponent({
  onChange,
  value,
  placeholder,
}: {
  onChange: (value: string) => void;
  value: string;
  placeholder?: string;
}) {
  return (
    <div className='flex gap-2 w-60 2xl:w-min rounded-md p-2'>
      <IoSearch className='text-2xl light-gray-color m-auto' />
      <div className='flex w-full xl:w-[12rem] border-t-0 border-r-0 border-l-0 border-b-1 border-b-[#B9BCC1] border-solid'>
        <TextInput
          data-testid='search-role'
          variant="unstyled"
          value={value}
          placeholder={placeholder ?? 'Search by keywords'}
          className='outline-none text-sm pb-1 w-full xl:w-[10rem]'
          onChange={(e) => onChange(e.target.value)}
        />

        <button
          className={`border-0 p-0 bg-transparent  ${value.length > 0 ? 'opacity-100 cursor-pointer' : 'opacity-0'}`}
          onClick={() => onChange('')}>
          <IoClose className='text-[#828282]' />
        </button>
      </div>
    </div>
  );
}
