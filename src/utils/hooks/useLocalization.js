import {LocalizationContext} from '@constants/context';
import {useContext} from 'react';

const useLocalization = () => {
    const {locale, setLocale, t} = useContext(LocalizationContext);
    return {locale, setLocale, t};
};
export {useLocalization};
