import type { TKey } from '@/types/i18n';

export interface Certification {
  id: string;
  title: TKey | string;
  date: TKey;
  description: TKey;
}

export const certifications = [] satisfies Array<Certification>;
