import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function buildWhatsAppShareText(valentineName: string, inviteUrl: string) {
  const message = `Hey ${valentineName}! I made something sweet for you 💖\nOpen this: ${inviteUrl}`;
  return `https://wa.me/?text=${encodeURIComponent(message)}`;
}

export function createSlug(seed: string) {
  const cleaned = seed.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)+/g, '');
  const suffix = Math.random().toString(36).slice(2, 7);
  return `${cleaned || 'valentine'}-${suffix}`;
}
