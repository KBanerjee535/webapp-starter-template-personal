import { useState } from 'react';
import { useSearchParams } from 'react-router-dom';

export default function useCustomPagination() {
  const [searchParams, setSearchParams] = useSearchParams();
  const pageParam = searchParams.get('page') || 1;

  const [page, setPage] = useState(Number(pageParam));
  const [limit, setLimit] = useState(10);

  const updatePageParams = (page: number, setParams = true) => {
    setPage(page);
    if (setParams) {
      setSearchParams({
        page: `${page}`,
      });
    }
  };

  return {
    page,
    updatePageParams,
    updateLimit: setLimit,
    limit,
  };
}
