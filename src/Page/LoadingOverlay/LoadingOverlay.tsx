import { LoadingOverlay } from '@mantine/core';

export default function LoadingOverLay({ loading }: { loading: boolean }) {
  return (
    <LoadingOverlay
      visible={loading}
      zIndex={10}
      overlayProps={{ radius: 'sm', blur: 2 }}
    />
  );
}
