import { Pagination, useCombobox } from '@mantine/core';

export default function CustomPagination({
  rowCount,
  total,
  page,
  updatePageParams,
  limit,
  currentPageDataCount,
}: {
  rowCount: number;
  total: number;
  page: number;
  updatePageParams: (page: number) => void;
  limit: number;
  currentPageDataCount: number;
}) {
  const combobox = useCombobox({
    onDropdownClose: () => combobox.resetSelectedOption(),
  });

  return (
    <div className='flex flex-col md:flex-row justify-between items-center w-full px-5 py-3'>
      {rowCount > 0 && (
        <p className={``}>
          Showing {(page - 1) * limit + 1} to{' '}
          {(page - 1) * limit + currentPageDataCount} of {rowCount} entries
        </p>
      )}
      <div className='flex flex-col md:flex-row gap-2 items-center'>
        <Pagination
          total={total}
          onChange={(value) => updatePageParams(value)}
          value={page}
        />
      </div>
    </div>
  );
}
