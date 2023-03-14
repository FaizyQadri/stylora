import React, {useState} from 'react';
import PropTypes from 'prop-types';
import DialogueBox from '@components/Modal/DialogueBox';
import {navigationRef} from '@constants/refs';
import {useLocalization} from 'src/utils/hooks/useLocalization';
const LoginPopupContext = React.createContext();

const LoginPopupProvider = ({children}) => {
    // localization start
    const {t} = useLocalization();
    const screenName = 'DialogueBox';

    const [isVisible, setIsVisible] = useState(false);
    const openPopup = () => setIsVisible(true);
    const closePopup = () => setIsVisible(false);
    const navigateToLogin = () => {
        closePopup();
        navigationRef.current?.navigate('AuthenticationTabs', {
            screen: 'Login',
        });
    };

    return (
        <LoginPopupContext.Provider value={{isVisible, openPopup, closePopup}}>
            {children}
            <DialogueBox
                isVisible={isVisible}
                rightBtnText={t(`${screenName}.login`)}
                onClose={closePopup}
                onCancelButton={closePopup}
                onDangerButton={navigateToLogin}
                focusLeft={false}
                focusRight={true}
                title={t(`${screenName}.loginAppTitle`)}
                message={t(`${screenName}.loginAppMsg`)}
            />
        </LoginPopupContext.Provider>
    );
};

export default LoginPopupProvider;
LoginPopupProvider.propTypes = {
    children: PropTypes.element,
};
export {LoginPopupContext};
