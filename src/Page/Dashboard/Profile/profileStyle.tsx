import { createStyles } from '@mantine/emotion';

export const profileStyle = createStyles((theme, _, u) => ({
  header: {
    background: theme.colors.primary[9],
    color: theme.colors.primary[1],

    [u.dark]: {
      background: theme.colors.primary[7],
    }
  },
}));
