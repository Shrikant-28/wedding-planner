import { Category } from '../models/task.model';

export const CATEGORIES: Category[] = [
  { key: 'venue', label: 'Venue', emoji: '💒' },
  { key: 'catering', label: 'Catering', emoji: '🍽️' },
  { key: 'decorations', label: 'Decorations', emoji: '🎨' },
  { key: 'invitations', label: 'Invitations', emoji: '💌' },
  { key: 'attire', label: 'Attire', emoji: '👗' },
  { key: 'photography', label: 'Photography', emoji: '📸' },
  { key: 'other', label: 'Other', emoji: '📋' }
];

export const CATEGORY_EMOJIS: { [key: string]: string } = {
  venue: '💒',
  catering: '🍽️',
  decorations: '🎨',
  invitations: '💌',
  attire: '👗',
  photography: '📸',
  other: '📋'
};

export const PRIORITY_INDICATORS: { [key: string]: string } = {
  high: '⚡',
  medium: '⭐',
  low: '⚡'
};
