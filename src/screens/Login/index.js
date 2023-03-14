import {
    StyleSheet,
    Text,
    TouchableOpacity,
    ScrollView,
    View,
} from 'react-native';
import React, {useEffect, useState} from 'react';
import {CommonActions, useNavigation} from '@react-navigation/native';
import CustomInput from '@textinputs/CustomInput';
import CustomButton from '@button/CustomButton';
import colors from '@constants/colors';
import commonStyle from '@styles/commonStyle';
import fonts from '@constants/fonts';
import DeviceInfo from 'react-native-device-info';
import {batch, useDispatch} from 'react-redux';
import AuthenticationServices from '@services/AuthenticationServices';
import {SUCCESS_CODE} from 'src/api/StatusCodes';
import {regex} from '@constants/regex';
import {saveInLocalStorage, USER_DATA_KEY} from '@storage/appLocalStorage';
import {initCartSessionId, setUserInfo} from '@redux/slice/AuthenticationSlice';
import {navigationRef} from '@constants/refs';
import Loader from '@components/Animation/Loader';
import staticimages from '@constants/staticimages';
import {useLoader} from 'src/utils/hooks/useLoader';
import {useCancelToken} from 'src/utils/hooks/useCancelToken';
import {heightToDp, widthToDp} from '@constants/Responsive';
import spacing from '@constants/spacing';
import {showToast} from 'src/helpers/utility';
import {useLocalization} from 'src/utils/hooks/useLocalization';

export default function Login() {
    const {t} = useLocalization();
    const screenName = 'Login';
    const common = 'Common';

    const source = useCancelToken();
    const [loader, setLoader] = useLoader('login_api');
    const navigation = useNavigation();
    const dispatch = useDispatch();
    const VersionText = `${t(`${common}.appVersion`)}${DeviceInfo.getVersion()}`;
    const [loginData, setLoginData] = useState({
        email: '',
        password: '',
        showPassword: true,
    });
    const [error, setError] = useState({
        email: '',
        password: '',
    });
    const [startFormValidation, setStartFormValidation] = useState(false);
    const [pVisible, setpvisible] = useState(true);
    const showEmailError = !!error.email && startFormValidation ? true : false;
    const showPasswordError =
    !!error.password && startFormValidation ? true : false;

    const onChangeText = (name, value) =>
        setLoginData({...loginData, [name]: value});

    const onShowPassword = () => setpvisible(!pVisible);

    const handleFormValidation = () => {
        let isValid = true;
        const {email, password} = loginData;
        const cloneError = Object.assign({}, error);

        if (!email) {
            isValid = false;
            cloneError.email = t(`${common}.errors.enterEmail`);
        } else if (!regex.email.test(email)) {
            isValid = false;
            cloneError.email = t(`${common}.errors.invalidEmail`);
        } else {
            cloneError.email = '';
        }

        if (!password) {
            isValid = false;
            cloneError.password = t(`${common}.errors.enterPassword`);
        } else if (password.length < 8) {
            isValid = false;
            cloneError.password = t(`${common}.errors.invalidPass`);
        } else {
            cloneError.password = '';
        }
        // else if (!regex.password.test(password)) {
        //     isValid = false;
        //     cloneError.password =
        //         'Password should contain atleast 1 Capital letter and 1 small letter and a special character #?!@$%^&*-\'';
        // }
        setStartFormValidation(true);
        setError(cloneError);
        return isValid;
    };

    const onLogin = async () => {
        const canMakeNetworkRequest = handleFormValidation();
        if (!canMakeNetworkRequest) return;
        try {
            // eslint-disable-next-line no-undef
            const formdata = new FormData();
            formdata.append('email', loginData.email);
            formdata.append('password', loginData.password);
            formdata.append('country_id', '1');
            setLoader(true);
            const response = await AuthenticationServices.login(formdata, source);
            setLoader(false);
            showToast(response.data.message);

            if (response.data.success === SUCCESS_CODE) {
                const dataToBeSave = {
                    userInfo: response.data.data,
                    cart_session_id: '',
                };
                saveInLocalStorage(dataToBeSave, USER_DATA_KEY);
                batch(() => {
                    dispatch(initCartSessionId());
                    dispatch(setUserInfo(dataToBeSave));
                });
                navigationRef.current?.dispatch(
                    CommonActions.reset({
                        index: 0,
                        routes: [
                            {
                                name: 'BottomTabs',
                                params: {screen: 'Home'},
                            },
                        ],
                    }),
                );
            }
        } catch (error) {
            console.log(error, 'from catch of onLogin method');
            setLoader(false);
        }
    };

    const onForgetPassword = () => {
        navigation.navigate('ForgetPaswword');
    };

    const onBrowse = () =>
        navigationRef.current?.dispatch(
            CommonActions.reset({
                index: 0,
                routes: [
                    {
                        name: 'BottomTabs',
                        params: {screen: 'Home'},
                    },
                ],
            }),
        );
    useEffect(() => {
        if (!startFormValidation) return;
        handleFormValidation();
    }, [loginData]);

    return (
        <React.Fragment>
            <ScrollView
                style={[commonStyle.root]}
                contentContainerStyle={[styles.paddingTop]}
                keyboardShouldPersistTaps={'always'}
                showsVerticalScrollIndicator={false}>
                <CustomInput
                    value={loginData.email}
                    name={'email'}
                    placeholder={t(`${screenName}.emailPlaceHolder`)}
                    onChangeText={onChangeText}
                    errorStyle={showEmailError ? styles.errorMessageStyle : {}}
                    showErrorField={showEmailError}
                    errorMessage={error.email}
                />
                <CustomInput
                    placeholder={t(`${screenName}.passwordPlaceHolder`)}
                    value={loginData.password}
                    name={'password'}
                    onChangeText={onChangeText}
                    passwordVisible={pVisible}
                    inputType={'password'}
                    onShowPassword={onShowPassword}
                    showEye={true}
                    errorStyle={[
                        styles.customStyle,
                        showPasswordError && styles.errorMessageStyle,
                    ]}
                    showErrorField={showPasswordError ? true : false}
                    errorMessage={error.password}
                />
                <TouchableOpacity onPress={onForgetPassword} style={[styles.forgotBtn]}>
                    <Text style={styles.forgotText}>
                        {`${t(`${screenName}.forgotPasswordText`)} ?`}
                    </Text>
                </TouchableOpacity>
                <CustomButton title={t(`${screenName}.loginTitle`)} onPress={onLogin} />
                <View style={styles.orTextWrapper}>
                    <View style={styles.line} />
                    <Text style={styles.orText}>{t(`${screenName}.or`)}</Text>
                    <View style={styles.line} />
                </View>
                <CustomButton
                    title={t(`${screenName}.browseButtonText`)}
                    onPress={onBrowse}
                />
                <View style={styles.appVersion}>
                    <Text style={styles.txtVersion}>{VersionText}</Text>
                </View>
            </ScrollView>
            <Loader
                lottieSource={staticimages.loader2}
                wrapperType={'modal'}
                isVisible={loader}
                containerStyle={styles.animatedContainerStyle}
            />
        </React.Fragment>
    );
}

const styles = StyleSheet.create({
    forgotText: {
        marginVertical: heightToDp(1),
        color: colors.black,
        textDecorationLine: 'underline',
        textDecorationColor: colors.black,
        ...fonts.quicksandRegular14,
    },
    paddingTop: {
        paddingTop: heightToDp(1.5),
        flexGrow: 1,
    },
    appVersion: {
        flex: 1,
        alignSelf: 'center',
        justifyContent: 'flex-end',
        paddingBottom: spacing.SIDE_SPACING,
    },
    txtVersion: {
        color: colors.black,
        opacity: 0.43,
        ...fonts.quicksandMedium14,
    },
    forgotBtn: {
        alignSelf: 'flex-start',
    },
    errorMessageStyle: {
        borderWidth: 0.9,
        borderColor: colors.red,
    },
    animatedContainerStyle: {
        backgroundColor: 'transparent',
    },
    customStyle: {
        backgroundColor: colors.white,
        width: '100%',
        flexDirection: 'row',
        borderRadius: 2,
    },
    orTextWrapper: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
    },
    orText: {
        ...fonts.quicksandRegular14,
    },
    line: {
        borderBottomWidth: 0.5,
        borderColor: colors.grey,
        flex: 0.2,
        marginHorizontal: widthToDp(4),
    },
});
