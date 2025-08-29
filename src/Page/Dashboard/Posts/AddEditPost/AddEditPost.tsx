import { useMutation, useQuery } from '@apollo/client';
import { zodResolver } from '@hookform/resolvers/zod';
import { useAppSelector } from 'Lib/Store/hooks';
import { errorHandler } from 'Lib/errorHandler';
import { GET_POST } from 'graphql/post/get-post.query';
import { UPDATE_POST_MUTATION } from 'graphql/post/update-post.mutation';
import React, { useEffect, useState } from 'react';
import { FormProvider, useForm } from 'react-hook-form';
import { useNavigate, useParams } from 'react-router-dom';
import { postManagementRoute } from '../posts-management-route';
import { Button, TextInput } from '@mantine/core';
import { Editor } from '@tinymce/tinymce-react';
import { postSchema } from 'validators/postSchema';
import { CREATE_POST } from 'graphql/post/create-post.mutation';
import UserSelect from '../SelectUserComponent/SelectUserComponent';

export default function AddEditPost() {
  const { id } = useParams();
  const user = useAppSelector((state) => state.user.currentUser);
  const [content, setContent] = useState<string | null | undefined>('');
  const [isPublished, setIsPublished] = useState(false);
  const [authorId, setAuthorId] = useState<string | null>(
    user?.id ? user.id : null
  );
  const navigate = useNavigate();

  const { data } = useQuery(GET_POST, {
    skip: !id,
    variables: { getPostInput: { id: id || '' } },
    onCompleted: (data) => {
      setContent(data.getPost?.content);
    },
    onError: (error) => {
      errorHandler({ error, showToast: true });
    },
    fetchPolicy: 'no-cache',
  });

  const handleEditorChange = (newContent: string) => {
    setContent(newContent);
  };

  const [createPost, { loading }] = useMutation(CREATE_POST);

  const [updatePost, { loading: updatePostLoading }] = useMutation(
    UPDATE_POST_MUTATION,
    {
      fetchPolicy: 'no-cache',
    }
  );

  const form = useForm({
    resolver: zodResolver(postSchema),
  });

  useEffect(() => {
    form.reset({
      title: data?.getPost?.title || '',
    });
  }, [data]);

  const submitHandler = (values: any) => {
    if (id) {
      updatePost({
        variables: {
          postId: id || '',
          updatePostInput: {
            title: values.title,
            content: content,
            published: isPublished,
            authorId: authorId,
          },
        },
        onCompleted: () => {
          navigate(postManagementRoute.postManagementList.path);
        },
        onError: (error) => {
          errorHandler({ error, showToast: true });
        },
      });
    } else {
      createPost({
        variables: {
          createPostInput: {
            title: values.title,
            content: content,
            published: isPublished,
            authorId: authorId,
          },
        },
        onCompleted: () => {
          navigate(postManagementRoute.postManagementList.path);
        },
        onError: (error) => {
          errorHandler({ error, showToast: true });
        },
      });
    }
  };

  return (
    <div>
      <h3>{id ? 'Edit' : 'Add'} Post</h3>
      <FormProvider {...form}>
        <form onSubmit={form.handleSubmit(submitHandler)}>
          <TextInput
            label='Title'
            {...form.register('title')}
            placeholder='Enter Your Title...'
          />
          <h4>Content</h4>
          <Editor
            tinymceScriptSrc={'/tinymce/tinymce.min.js'}
            value={content || ''}
            onEditorChange={handleEditorChange}
            init={{
              licenseKey: 'gpl',
              height: 400,
              menubar: false,
              plugins: 'advlist autolink link image lists charmap  preview code',
              toolbar: 'undo redo | formatselect | bold italic underline | alignleft aligncenter alignright | bullist numlist | link image | code',
            }}
          />
          <UserSelect
            authorId={authorId}
            setId={(value) => setAuthorId(value)}
          />
          <div className='flex gap-2'>
            <Button
              type='submit'
              className='mt-4 border-2 border-orange-500 bg-transparent hover:bg-orange-500 text-orange-500'
              onClick={() => setIsPublished(false)}
              loading={updatePostLoading || loading}>
              Save as Draft
            </Button>
            <Button
              type='submit'
              className='mt-4 border-2 border-green-500 bg-transparent hover:bg-green-500 text-green-500'
              onClick={() => setIsPublished(true)}
              loading={updatePostLoading || loading}>
              Publish
            </Button>
          </div>
        </form>
      </FormProvider>
    </div>
  );
}
