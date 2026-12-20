'use client';

import { useEffect, useState } from 'react';
import { Provider } from 'react-redux';
import { I18nextProvider } from 'react-i18next';
import type { i18n as I18nInstance } from 'i18next';
import { createI18n } from '@/lib/i18n';
import { applyDocumentLanguage } from '@/lib/locale';
import { makeStore, type AppStore } from '@/store';
import { hydrateFavorites } from '@/store/slices/favoritesSlice';
import type { Language } from '@/lib/types';

const FAVORITES_KEY = 'rooftop_favorites';

function FavoritesSync({ store }: { store: AppStore }) {
  useEffect(() => {
    try {
      const stored = window.localStorage.getItem(FAVORITES_KEY);
      if (stored) store.dispatch(hydrateFavorites(JSON.parse(stored) as string[]));
    } catch {
      // a corrupt entry just means the list starts empty
    }

    const unsubscribe = store.subscribe(() => {
      try {
        window.localStorage.setItem(FAVORITES_KEY, JSON.stringify(store.getState().favorites.ids));
      } catch {
        // private mode can refuse writes; the session list still works
      }
    });

    return unsubscribe;
  }, [store]);

  return null;
}

export function Providers({ children, language }: { children: React.ReactNode; language: Language }) {
  const [store] = useState<AppStore>(() => makeStore());
  const [i18n] = useState<I18nInstance>(() => createI18n(language));

  useEffect(() => {
    if (i18n.language !== language) {
      i18n.changeLanguage(language);
    }
    applyDocumentLanguage(language);
  }, [i18n, language]);

  return (
    <Provider store={store}>
      <I18nextProvider i18n={i18n}>
        <FavoritesSync store={store} />
        {children}
      </I18nextProvider>
    </Provider>
  );
}
