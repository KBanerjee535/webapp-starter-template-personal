import { useMantineTheme, useComputedColorScheme } from '@mantine/core';

export function useMantineThemeValues() {
  const mantineTheme = useMantineTheme();
  const computedColorScheme = useComputedColorScheme('light');

  const backgroundColor = computedColorScheme === 'light' 
  ? mantineTheme.white 
  : mantineTheme.colors.dark[7];

const textColor = computedColorScheme === 'light'
  ? mantineTheme.colors.primary[9]
  : mantineTheme.colors.dark[0];

const hoverColor = computedColorScheme === 'light'
  ? mantineTheme.colors.primary[0]
  : mantineTheme.colors.dark[6];
  
  return {
    primaryColor: mantineTheme.colors.primary[6],
    fontFamily: mantineTheme.fontFamily,
    backgroundColor,
    hoverColor,
    textColor,
    colorScheme: computedColorScheme,
  };
}