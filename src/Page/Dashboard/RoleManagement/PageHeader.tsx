import React from 'react';
import { Title, Text } from '@mantine/core';

interface PageHeaderProps {
  title: string;
  subtitle: string;
}

export default function PageHeader({
  title,
  subtitle,
}: Readonly<PageHeaderProps>) {
  return (
    <div className='flex justify-between items-start'>
      <div>
        <Title
          size='h1'
          order={1}
          className='first-letter:uppercase'>
          {title}
        </Title>
        {subtitle && (
          <Text
            fw={500}
            c='dimmed'
            className='first-letter:uppercase'>
            {subtitle}
          </Text>
        )}
      </div>
    </div>
  );
}
