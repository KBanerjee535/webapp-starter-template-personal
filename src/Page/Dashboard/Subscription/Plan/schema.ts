import { z } from 'zod';

export const addSubscriptionPlanSchema = z.object({
  name: z
    .string()
    .min(1, 'Plan name is required.')
    .min(3, 'Subscription name must be at least 3 characters long')
    .max(50, 'Subscription name cannot exceed 50 characters'),
  description: z
    .string()
    .min(1, 'Please provide plan description.')
    .min(3, 'Subscription description must be at least 3 characters long')
    .max(50, 'Subscription description cannot exceed 50 characters'),
  durationDays: z.coerce
    .number({ message: 'Please enter valid plan duration' })
    .int({ message: 'Please enter valid plan duration' })
    .nonnegative('Plan duration days cannot be negetive')
    .gt(0, 'Duration cannot be zero.')
    .min(1, `Plan's duration is required.`),
  price: z.coerce
    .number({ message: 'Please enter valid price for the plan' })
    .int({ message: 'Please enter valid price for the plan' }),
  currency: z.string(),
  isActive: z.boolean(),
});
