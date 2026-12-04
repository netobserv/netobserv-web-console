import i18n from 'i18next';
import httpBackend from 'i18next-http-backend';
import { initReactI18next } from 'react-i18next';
import { getLanguage } from './language';

export const initI18N = (loadPath: string, useSuspense: boolean) => {
  //init standalone i18n translations
  return (
    i18n
      // fetch json files
      // learn more: https://github.com/i18next/i18next-http-backend
      .use(httpBackend)
      // pass the i18n instance to react-i18next.
      .use(initReactI18next)
      // init i18next
      // for all options read: https://www.i18next.com/overview/configuration-options
      .init({
        backend: { loadPath },
        lng: getLanguage(),
        fallbackLng: 'en',
        load: 'languageOnly',
        debug: process.env.NODE_ENV === 'development',
        contextSeparator: '~',
        ns: ['plugin__netobserv-plugin'],
        defaultNS: 'public',
        nsSeparator: '~',
        keySeparator: false,
        react: {
          useSuspense,
          transSupportBasicHtmlNodes: true // allow <br/> and simple html elements in translations
        },
        saveMissing: true,
        missingKeyHandler: function (lng, ns, key) {
          console.error(`Missing i18n key "${key}" in namespace "${ns}" and language "${lng}."`);
        }
      })
  );
};
