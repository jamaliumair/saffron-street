import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';
export function cn(...inputs) { return twMerge(clsx(inputs)); }
export function money(amount) { return `Rs. ${Number(amount).toLocaleString('en-PK')}`; }
