import { z } from 'zod';

export const subscriptionPlanInfoSchema = z.object({
  title: z
    .string()
    .min(1, 'Info title is required.')
    .min(3, 'Info title must be at least 3 characters long')
    .max(50, 'Info title cannot exceed 50 characters'),
  description: z
    .string()
    .min(1, 'Please provide info description.')
    .min(3, 'Info description must be at least 3 characters long')
    .max(50, 'Info description cannot exceed 50 characters'),
  feature: z.string(),
  enabled: z.boolean(),
});
