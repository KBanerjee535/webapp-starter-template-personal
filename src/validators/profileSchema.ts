import { z } from 'zod';
import { passwordValidationSchema } from './passwordSchema';

export const profilePersonalInfoSchema = z.object({
  name: z
    .string()
    .min(3, 'Name must be at least 3 characters long')
    .transform((val) => val.trim()),
  email: z.string(),
});

export const profilePasswordChangeSchema = z
  .object({
    password: passwordValidationSchema,
    confirmPassword: z.string().trim(),
  })
  .superRefine((data, ctx) => {
    const { password, confirmPassword } = data;
    if (!confirmPassword) {
      ctx.addIssue({
        code: 'custom',
        path: ['confirmPassword'],
        message: 'Confirm Password is required',
      });
    }
    if (password !== confirmPassword) {
      ctx.addIssue({
        code: 'custom',
        path: ['confirmPassword'],
        message: `Password and Confirm Password doesn't match.`,
      });
    }
  });
