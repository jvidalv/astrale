import { I18n } from 'i18n-js';

import Translations from './translations';
import { deviceLanguage } from './utils/language';

const i18n = new I18n(Translations);
i18n.locale = deviceLanguage();
i18n.enableFallback = true;
i18n.defaultLocale = 'en';

export default i18n;
