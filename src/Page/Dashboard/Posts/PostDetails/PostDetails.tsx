import { useQuery } from '@apollo/client';
import { Button } from '@mantine/core';
import { errorHandler } from 'Lib/errorHandler';
import { GET_POST } from 'graphql/post/get-post.query';
import React from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { IoMdArrowBack } from 'react-icons/io';

export default function PostDetails() {
  const { id } = useParams();
  const navigate = useNavigate();

  const { data } = useQuery(GET_POST, {
    skip: !id,
    variables: { getPostInput: { id: id || '' } },
    onError: (error) => {
      errorHandler({ error, showToast: true });
    },
    fetchPolicy: 'no-cache',
  });

  return (
    <div>
      <Button
        variant='subtle'
        onClick={() => navigate(-1)}>
        <IoMdArrowBack />
        <span className='ml-2'>Back</span>
      </Button>
      <h1 className='text-center'>{data?.getPost?.title}</h1>
      <div dangerouslySetInnerHTML={{ __html: data?.getPost?.content || '' }} />
    </div>
  );
}
