import { getRequestConfig } from 'next-intl/server';
import messages from '../../messages/en.json';

export const locales = ['en'] as const;
export type Locale = (typeof locales)[number];

export const defaultLocale: Locale = 'en';

export default getRequestConfig(async () => {
    return {
        locale: defaultLocale,
        messages,
        timeZone: 'Asia/Kolkata'
    };
});
