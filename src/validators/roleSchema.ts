import { z } from 'zod';

export const roleSchema = z.object({
  title: z.string().trim().min(1, { message: 'Name cannot be empty' }),
  description: z.string().optional(),
});
