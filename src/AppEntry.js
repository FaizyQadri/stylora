import {
    SafeAreaView,
    StatusBar,
    StyleSheet,
    KeyboardAvoidingView,
} from 'react-native';
import React, {useEffect, useState} from 'react';
import colors from '@constants/colors';
import MainStack from '@routes/MainStack';
import {GestureHandlerRootView} from 'react-native-gesture-handler';
import SplashScreen from 'react-native-splash-screen';
import LocalizationProvider from '@providers/LocalizationProvider';
import {
    APP_DATA_KEY,
    retreiveFromLocalStorage,
    saveInLocalStorage,
    USER_DATA_KEY,
} from '@storage/appLocalStorage';
import {
    initCartSessionId,
    setCartSessionId,
    setUserInfo,
} from '@redux/slice/AuthenticationSlice';
import {useDispatch, useSelector} from 'react-redux';
import ProductServices from '@services/ProductServices';
import {useCancelToken} from './utils/hooks/useCancelToken';
import {FAILURE_CODE, SUCCESS_CODE} from '@api/StatusCodes';
import {initMyBagInfo, setMyBagInfo} from '@redux/slice/MyBagSlice';
import LoginPopupProvider from '@providers/LoginPopupProvider';
import {setRecentlyViewedProduct} from '@redux/slice/HomeSlice';
import {checkPlatform} from './helpers/utility';
import {usePageReloader} from './utils/hooks/usePageReloader';
const AppEntry = () => {
    const {reload} = usePageReloader('MyBag');
    const dispatch = useDispatch();
    const [appReady, setAppReady] = useState(false);
    const source = useCancelToken();
    const remember_token = useSelector(
        state => state.AuthenticationSlice.userInfo?.remember_token,
    );

    const fetchBags = async () => {
        try {
            // eslint-disable-next-line no-undef
            const formdata = new FormData();
            formdata.append('country_id', '1');
            const response = await ProductServices.cart_list(formdata, source);
            if (response.data?.success === SUCCESS_CODE) {
                const products = response.data.data;
                const cart_session_id =
                    response.data.data.result[0].cart_session_id;
                dispatch(setMyBagInfo({myBagInfo: products}));
                dispatch(setCartSessionId({cart_session_id}));
                const obj = {
                    cart_session_id,
                    myBagInfo: products,
                };
                saveInLocalStorage(obj, USER_DATA_KEY);
            } else if (response.data?.success === FAILURE_CODE) {
                dispatch(initMyBagInfo());
                const obj = {myBagInfo: {}};
                saveInLocalStorage(obj, USER_DATA_KEY);
                dispatch(initCartSessionId());
            }
        } catch (error) {
            console.log(error, 'from fetchBags');
        }
    };

    /**
     *
     * @returns init method runs once the app gets mounted
     */
    const init = () =>
        new Promise(resolve => {
            (async () => {
                const user_data = await retreiveFromLocalStorage(USER_DATA_KEY);
                const app_data = await retreiveFromLocalStorage(APP_DATA_KEY);

                try {
                    if (user_data) {
                        if (user_data?.myBagInfo) {
                            dispatch(
                                setMyBagInfo({myBagInfo: user_data.myBagInfo}),
                            );
                        }
                        if (user_data?.userInfo?.remember_token) {
                            dispatch(
                                setUserInfo({userInfo: user_data?.userInfo}),
                            );
                        }
                        if (user_data?.cart_session_id) {
                            dispatch(
                                setCartSessionId({
                                    cart_session_id: user_data?.cart_session_id,
                                }),
                            );
                        }
                    }
                    if (app_data) {
                        const hasRecentlyViewed =
                            JSON.stringify(app_data?.recentlyViewedProduct) !==
                            JSON.stringify({});

                        if (hasRecentlyViewed) {
                            dispatch(
                                setRecentlyViewedProduct(
                                    app_data?.recentlyViewedProduct,
                                ),
                            );
                        }
                    }
                } catch (error) {
                    console.log(error, 'from catch block of init');
                } finally {
                    resolve();
                }
            })();
        });

    useEffect(() => {
        init().finally(() => setAppReady(true));
    }, []);
    useEffect(() => {
        if (!appReady) return;
        setTimeout(() => SplashScreen.hide(), 500);
    }, [appReady]);

    useEffect(() => {
        if (!appReady) return;
        fetchBags();
    }, [remember_token, appReady, reload]);

    return (
        <LocalizationProvider>
            <LoginPopupProvider>
                <SafeAreaView style={styles.root}>
                    <KeyboardAvoidingView
                        style={styles.root}
                        behavior={checkPlatform('padding', undefined)}>
                        <GestureHandlerRootView style={styles.root}>
                            <StatusBar
                                backgroundColor={colors.white}
                                barStyle="dark-content"
                            />
                            <MainStack />
                        </GestureHandlerRootView>
                    </KeyboardAvoidingView>
                </SafeAreaView>
            </LoginPopupProvider>
        </LocalizationProvider>
    );
};

export default AppEntry;
const styles = StyleSheet.create({
    root: {
        flex: 1,
        backgroundColor: 'white',
    },
});
