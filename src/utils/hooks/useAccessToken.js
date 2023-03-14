import {store} from '@redux/store';

const useAccessToken = () => {
    return store.getState().AuthenticationSlice.userInfo.remember_token;
};

export {useAccessToken};
