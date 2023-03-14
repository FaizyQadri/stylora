import {LoginPopupContext} from '@providers/LoginPopupProvider';
import {useContext} from 'react';

const useLoginPopup = () => {
    const {isVisible, openPopup, closePopup} = useContext(LoginPopupContext);
    return {isVisible, openPopup, closePopup};
};

export {useLoginPopup};
