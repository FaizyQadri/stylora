import {I18n} from 'i18n-js';
import en from '@translations/en.json';

const i18n = new I18n({
    en,
});
i18n.enableFallback = true;
export {i18n};
