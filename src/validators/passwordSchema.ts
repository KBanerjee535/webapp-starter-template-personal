import { z } from 'zod';

export const passwordValidationSchema = z
  .string()
  .min(8, 'Password must be at least 8 characters long.')
  .regex(/^(?=.*[A-Za-z])(?=.*\d)(?=.*[@$!%*#?&])[A-Za-z\d@$!%*#?&]+$/, {
    message:
      'Password must contain at least one letter, one number, and one special character',
  })
  .trim();
