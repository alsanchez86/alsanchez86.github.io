import { Translation } from '@/constants/i18n';

export type TFunction = (key: keyof Translation) => string;
export type TKey = Parameters<App.Locals['t']>[0];
