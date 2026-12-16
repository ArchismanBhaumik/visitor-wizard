import type { Host, Visit } from '../types';

export const hosts: Host[] = [
  { id: 'EMP-77', name: 'Manish R' },
  { id: 'EMP-31', name: 'Sricharan' },
  { id: 'EMP-52', name: 'Dheeraj S' },
];

function minutesAgo(minutes: number) {
  return new Date(Date.now() - minutes * 60_000).toISOString();
}

export const seedVisits: Visit[] = [
  {
    id: 'V-3298',
    visitor: { name: 'Aarav Mehta', contact: '+91 9876543210' },
    purpose: 'Interview',
    hostEmployee: 'EMP-31',
    state: 'CHECKED_IN',
    createdAt: minutesAgo(48),
  },
  {
    id: 'V-3299',
    visitor: { name: 'Neha Kapoor', contact: '+91 9811122233' },
    purpose: 'Vendor meeting',
    hostEmployee: 'EMP-77',
    state: 'PENDING',
    createdAt: minutesAgo(22),
  },
  {
    id: 'V-3300',
    visitor: { name: 'Rahul Das', contact: '+91 9900012345' },
    purpose: 'Delivery',
    hostEmployee: 'EMP-52',
    state: 'APPROVED',
    createdAt: minutesAgo(15),
  },
  {
    id: 'V-3301',
    visitor: { name: 'Priya Sharma', contact: '+91 9812341234' },
    purpose: 'Vendor meeting',
    hostEmployee: 'EMP-77',
    state: 'DENIED',
    createdAt: minutesAgo(90),
  },
];
