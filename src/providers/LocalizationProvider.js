import React, {useMemo, useState} from 'react';
import {LocalizationContext} from '@constants/context';
import PropTypes from 'prop-types';
import {i18n} from '@translations/index';

const LocalizationProvider = ({children}) => {
    const [locale, setLocale] = useState('en');
    const value = useMemo(
        () => ({
            locale,
            /**
             * @param {string} lang
             * to change language in the app
             */
            setLocale,
            /**
             *
             * @param {string} scope
             * @param {object} options
             * @returns {Function}
             * function to translate given string into target language
             */
            t: (scope, options) => i18n.t(scope, options),
        }),
        [locale],
    );
    return (
        <LocalizationContext.Provider value={value}>
            {children}
        </LocalizationContext.Provider>
    );
};
LocalizationProvider.propTypes = {
    children: PropTypes.object,
};
export default LocalizationProvider;
// export {LocalizationProvider};
