
import { createTheme } from '@mantine/core';
import { generateColors } from '@mantine/colors-generator';

export const theme = createTheme({
  fontFamily: 'Open Sans, sans-serif',
  autoContrast: true,
  primaryColor: 'primary',
  colors: {
    'primary': generateColors('#63687C'),
  },
});
