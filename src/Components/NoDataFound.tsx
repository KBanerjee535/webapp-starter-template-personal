import React from 'react';

interface NoDataProps {
  heading?: string;
  content: string;
}

export default function NoDataFound({
  heading,
  content,
}: Readonly<NoDataProps>) {
  return (
    <div className='flex flex-col justify-center items-center w-fit  text-primary mx-auto '>
      <div
        className={'md:text-lg text-xsmd font-bold mt-4'}
        data-testid='no-results'>
        {heading ?? 'No Data Found!'}
      </div>
      <div
        className='font-normal md:text-xmd text-center text-xs mt-2 pb-2.5'
        data-testid='refine-search'>
        {content}
      </div>
    </div>
  );
}
