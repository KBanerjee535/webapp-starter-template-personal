import React from 'react';
import { Tooltip } from '@mantine/core';

export default function ShowTooltip({
  children,
  showTool,
  message,
}: {
  children: React.ReactNode;
  showTool: boolean;
  message: string;
}) {
  return showTool ? (
    <Tooltip
      multiline
      w={220}
      withArrow
      transitionProps={{ duration: 200 }}
      className='text-xs '
      label={message}>
      {children}
    </Tooltip>
  ) : (
    children
  );
}
