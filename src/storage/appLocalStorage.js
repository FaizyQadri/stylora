import AsyncStorage from '@react-native-async-storage/async-storage';
// user data structure
const defaultUserData = {
    userInfo: {},
    myBagInfo: {},
    cart_session_id: '',
};

const defaultAppData = {
    recentlyViewedProduct: {},
    recentSearch: [],
};

const APP_DATA_KEY = '@APP_DATA_KEY';
const USER_DATA_KEY = '@USER_DATA_KEY';

/**
 * @method saveInLocalStorage
 * @param {object} obj
 * @param {string} storageKey
 * @returns {undefined} function to save data in local storage of the app
 */
const saveInLocalStorage = async (obj = {}, storageKey = '') => {
    try {
        if (!(obj instanceof Object)) {
            console.warn(
                `You are trying to insert value of type ${typeof obj},expected value is should be an instance of object`,
            );
            return;
        }
        let data = await retreiveFromLocalStorage(storageKey);
        if (data) {
            for (let [key, value] of Object.entries(obj)) {
                data[key] = value;
            }
        } else {
            const defaultObj =
                storageKey === USER_DATA_KEY ? defaultUserData : defaultAppData;
            data = Object.assign({}, defaultObj);
            for (let [key, value] of Object.entries(obj)) {
                data[key] = value;
            }
        }
        AsyncStorage.setItem(storageKey, JSON.stringify(data));
    } catch (error) {
        console.log(error, 'from catch block of saveInLocalStorage method');
    }
};

/**
 * @method retreiveFromLocalStorage
 * @returns {object} function to retrieve data from local storage of the app
 */
const retreiveFromLocalStorage = async storageKey => {
    try {
        const data = await AsyncStorage.getItem(storageKey);
        if (!data) return null;
        return JSON.parse(data);
    } catch (error) {
        console.log(
            error,
            'from catch block of retreiveDataFromLocalStorage method',
        );
    }
};
/**
 *
 * @param {string} storageKey
 */
const deleteLocalStorage = async storageKey =>
    AsyncStorage.removeItem(storageKey);

export {
    defaultUserData,
    retreiveFromLocalStorage,
    saveInLocalStorage,
    deleteLocalStorage,
    APP_DATA_KEY,
    USER_DATA_KEY,
};
