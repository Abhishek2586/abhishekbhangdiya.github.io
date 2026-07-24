'use client';

import { ReactNode } from 'react';
import { NextIntlClientProvider } from 'next-intl';

type IntlMessages = { [key: string]: string | IntlMessages };

interface I18nProviderProps {
    children: ReactNode;
    locale: string;
    messages: IntlMessages;
    timeZone?: string;
}

export function I18nProvider({ children, locale, messages, timeZone = 'Asia/Kolkata' }: I18nProviderProps) {
    return (
        <NextIntlClientProvider locale={locale} messages={messages} timeZone={timeZone}>
            {children}
        </NextIntlClientProvider>
    );
}
