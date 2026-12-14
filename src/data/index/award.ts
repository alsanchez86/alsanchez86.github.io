import type { TKey } from '@/types/i18n';

export interface Award {
  id: string;
  title: TKey | string;
  date: TKey;
  description: TKey;
}

export const awards = [
  {
    id: 'ccc-hackathon',
    title: 'CCC Hackathon 2026: <small>Most Business Focused</small>',
    date: 'cccHackathonDate',
    description: 'cccHackathonDescription',
  },
  {
    id: 'wiki-bikes',
    title: 'wikiBikesTitle',
    date: 'wikiBikesDate',
    description: 'wikiBikesDescription',
  },
] satisfies Array<Award>;
