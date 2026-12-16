import { z } from 'zod';
export const visitorSchema = z.object({ name: z.string().trim().min(3, 'Enter at least 3 characters.'), contact: z.string().trim().regex(/^(?:\+91\s?)?[6-9]\d{9}$/, 'Use 10 digits, with an optional +91 prefix.') });
export const visitSchema = z.object({ purpose: z.string().min(1, 'Choose a visit purpose.'), hostEmployee: z.string().min(1, 'Select a host employee.') });
