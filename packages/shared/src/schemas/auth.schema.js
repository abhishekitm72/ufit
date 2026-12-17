import { z } from 'zod';
import { ROLES, ROLE_VALUES } from '../constants/roles.js';

const emailSchema = z.string().trim().toLowerCase().pipe(z.email('Enter a valid email address'));

// bcrypt only reads the first 72 bytes of a password
const passwordSchema = z
  .string()
  .min(8, 'Use at least 8 characters')
  .max(72, 'Use at most 72 characters');

export const loginSchema = z.object({
  email: emailSchema,
  password: z.string().min(1, 'Enter your password'),
});

export const registerSchema = z.object({
  name: z.string().trim().min(2, 'Enter your name').max(80),
  email: emailSchema,
  password: passwordSchema,
  role: z.enum(ROLE_VALUES).default(ROLES.COACH),
});
