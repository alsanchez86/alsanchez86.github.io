import { Translation } from '@/constants/i18n';

export type TFunction = (key: keyof Translation) => string;
export type TKey = Parameters<App.Locals['t']>[0];

import type { Locale } from '@/constants/i18n';
import type { useTranslations } from '@utils/i18n';

declare global {
  namespace App {
    interface Locals {
      locale: Locale;
      t: ReturnType<typeof useTranslations>;
    }
  }
}
