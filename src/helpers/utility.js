import {batch} from 'react-redux';
import {deleteLocalStorage, USER_DATA_KEY} from '@storage/appLocalStorage';
import {navigationRef} from '@constants/refs';
import {CommonActions} from '@react-navigation/native';
import {
    initCartSessionId,
    initUserInfo,
} from '@redux/slice/AuthenticationSlice';
import Toast from 'react-native-simple-toast';
import {initMyBagInfo} from '@redux/slice/MyBagSlice';
import {initRecentlyViewedProducts} from '@redux/slice/HomeSlice';
import {Platform} from 'react-native';
import {object} from 'prop-types';

const allSettled = promises =>
    Promise.all(
        promises.map(promise =>
            promise
                .then(data => ({state: 'fulfilled', data}))
                .catch(data => ({state: 'rejected', data})),
        ),
    );
/**
 *
 * @param {Array} arr
 * @returns {Array} appends the extra items in list and returns updated data
 */
const addExtraData = arr => {
    const data = [...arr];
    const moduloe = data.length % 3;
    const maxDiff = 3;
    if (moduloe > 0) {
        const elementsToBeAdded = maxDiff - (data.length % 3);
        for (let i = 0; i < elementsToBeAdded; i++) {
            data.push(false);
        }
    }
    return data;
};

const checkPlatform = (IOS, ANDROID) => (Platform.OS === 'ios' ? IOS : ANDROID);

const logoutMyUser = dispatch => {
    deleteLocalStorage(USER_DATA_KEY);
    batch(() => {
        dispatch(initUserInfo());
        dispatch(initMyBagInfo());
        dispatch(initCartSessionId());
        dispatch(initRecentlyViewedProducts());
    });
    navigationRef.current?.dispatch(
        CommonActions.reset({
            index: 0,
            routes: [
                {
                    name: 'AuthenticationTabs',
                },
            ],
        }),
    );
};

const removeDecimals = text => {
    return parseInt(text);
};

const showToast = (message, duration) =>
    Toast.show(message, duration || Toast.SHORT);
/**
 *
 * @param {*} var1
 * @param {*} var2
 * @returns {boolean} => this function accept's two parameters , compares it and return's the result
 */
const compareTwoVariables = (var1, var2) => {
    let result;
    if (Array.isArray(var1) && Array.isArray(var2)) {
        result = JSON.stringify(var1) === JSON.stringify(var2);
    } else if (
        typeof var1 === 'object' &&
        typeof var2 === 'object' &&
        var1 instanceof object &&
        var2 instanceof object
    ) {
        result = JSON.stringify(var1) === JSON.stringify(var2);
    } else {
        result = var1 === var2;
    }
    return result;
};

export {
    allSettled,
    addExtraData,
    logoutMyUser,
    removeDecimals,
    showToast,
    checkPlatform,
    compareTwoVariables,
};
