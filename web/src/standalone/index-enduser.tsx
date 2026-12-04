import React from 'react';
import { createRoot } from 'react-dom/client';
import { initI18N } from '../utils/init-i18n';
import App from './app';

initI18N('/locales/{{lng}}/{{ns}}.json', true).then(() => {
  const root = createRoot(document.getElementById('app')!);
  root.render(<App endUser={true} />);
});
