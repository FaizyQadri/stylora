import { StyleSheet, Text, View, ScrollView } from 'react-native';
import React, { useEffect, useState } from 'react';
import CustomInput from '@textinputs/CustomInput';
import commonStyle from '@styles/commonStyle';
import colors from '@constants/colors';
import fonts from '@constants/fonts';
import { CommonActions } from '@react-navigation/native';
import CustomButton from '@button/CustomButton';
import DeviceInfo from 'react-native-device-info';
import { batch, useDispatch } from 'react-redux';
import AuthenticationServices from '@services/AuthenticationServices';
import { SUCCESS_CODE } from 'src/api/StatusCodes';
import { regex } from '@constants/regex';
import { saveInLocalStorage, USER_DATA_KEY } from '@storage/appLocalStorage';
import { initCartSessionId, setUserInfo } from '@redux/slice/AuthenticationSlice';
import { navigationRef } from '@constants/refs';
import { useCancelToken } from 'src/utils/hooks/useCancelToken';
import { useLoader } from 'src/utils/hooks/useLoader';
import Loader from '@components/Animation/Loader';
import staticimages from '@constants/staticimages';
import spacing from '@constants/spacing';
import { useNavigation } from '@react-navigation/native';
import { showToast } from 'src/helpers/utility';
import * as Animatable from 'react-native-animatable';
import CheckBox from '@react-native-community/checkbox';
import { useLocalization } from 'src/utils/hooks/useLocalization';
import { heightToDp, widthToDp } from '@constants/Responsive';

export default function JoinUs() {
    // localization start
    const { t } = useLocalization();
    const screenName = 'JoinUs';
    const common = 'Common';

    const source = useCancelToken();
    const [loader, setLoader] = useLoader('register_api');
    const dispatch = useDispatch();
    const VersionText = `${t(`${common}.appVersion`)}${DeviceInfo.getVersion()}`;
    const navigation = useNavigation();
    const [registerData, setRegisterData] = useState({
        userName: '',
        phoneNumber: '',
        email: '',
        password: '',
        showPassword: true,
        agreeTerms: false,
    });
    const [error, setError] = useState({
        userName: '',
        phoneNumber: '',
        email: '',
        password: '',
        agreeTerms: '',
    });
    const [startFormValidation, setStartFormValidation] = useState(false);
    const [pVisible, setpVisible] = useState(true);

    const showUserNameError =
        !!error.userName && startFormValidation ? true : false;

    const showPhoneNumberError =
        !!error.phoneNumber && startFormValidation ? true : false;

    const showEmailError = !!error.email && startFormValidation ? true : false;

    const showPasswordError =
        !!error.password && startFormValidation ? true : false;

    const showAgreeTerms =
        !!error.agreeTerms && startFormValidation ? true : false;

    const handleFormValidation = () => {
        let isValid = true;
        const { userName, phoneNumber, email, password, agreeTerms } = registerData;
        const cloneError = Object.assign({}, error);

        if (!userName) {
            isValid = false;
            cloneError.userName = t(`${common}.errors.enterUserName`);
        }
        // else if (!regex.userName.test(userName)) {
        //     isValid = false;
        //     cloneError.userName = 'No speacial character in username';
        // }
        else if (userName.length > 15) {
            isValid = false;
            cloneError.userName = t(`${common}.errors.usernameLengthErr`);
        } else {
            cloneError.userName = '';
        }

        if (!phoneNumber) {
            isValid = false;
            cloneError.phoneNumber = t(`${common}.errors.enterPhoneNumber`);
        } else if (!regex.phoneNumber.test(phoneNumber)) {
            isValid = false;
            cloneError.phoneNumber = t(`${common}.errors.invalidPhoneNumber`);
        } else {
            cloneError.phoneNumber = '';
        }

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
            cloneError.password = t(`${common}.errors.passwordLengthErr`);
        } else {
            cloneError.password = '';
        }
        if (!agreeTerms) {
            isValid = false;
            cloneError.agreeTerms = t(`${common}.errors.agreeTermsErr`);
        } else {
            cloneError.agreeTerms = '';
        }

        setStartFormValidation(true);
        setError(cloneError);
        return isValid;
    };

    const onJoinUs = async () => {
        const canMakeNetworkRequest = handleFormValidation();
        if (!canMakeNetworkRequest) return;
        try {
            // eslint-disable-next-line no-undef
            const formdata = new FormData();
            formdata.append('name', registerData.userName);
            formdata.append('phone', registerData.phoneNumber);
            formdata.append('email', registerData.email);
            formdata.append('password', registerData.password);
            formdata.append('country_id', '1');
            setLoader(true);
            const response = await AuthenticationServices.register(formdata, source);
            showToast(response.data.message);
            showToast(response.data.message);
            setLoader(false);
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
                                params: { screen: 'Home' },
                            },
                        ],
                    }),
                );
            }
        } catch (error) {
            console.log(error, 'from catch of onJoinUs method');
        }
    };

    const navigateMeTo = (screen, info_type, heading) =>
        screen && navigation.navigate(screen, info_type, heading);

    useEffect(() => {
        if (!startFormValidation) return;
        handleFormValidation();
    }, [registerData]);

    const onChangeText = (name, value) => {
        if (name === 'phoneNumber' && /^\d+$/.test(value)) {
            setRegisterData({ ...registerData, [name]: value });
        } else {
            setRegisterData({ ...registerData, [name]: value });
        }
    };

    const onShowPassword = () => {
        setpVisible(!pVisible);
    };

    const agreeTerms = () => {
        setRegisterData({
            ...registerData,
            agreeTerms: !registerData.agreeTerms,
        });
    };

    const onPress = (info_type, heading) => {
        navigateMeTo('UserGeneralInfo', {
            info_type,
            heading,
        });
    };

    return (
        <React.Fragment>
            <ScrollView
                style={[commonStyle.root]}
                contentContainerStyle={[styles.paddingTop]}
                keyboardShouldPersistTaps={'always'}
                showsVerticalScrollIndicator={false}>
                <CustomInput
                    value={registerData.userName}
                    name={'userName'}
                    placeholder={t(`${screenName}.enterNamePlaceHolder`)}
                    onChangeText={onChangeText}
                    errorStyle={showUserNameError ? styles.errorMessageStyle : {}}
                    showErrorField={showUserNameError}
                    errorMessage={error.userName}
                />
                <CustomInput
                    value={registerData.phoneNumber}
                    placeholder={t(`${screenName}.enterNumberPlaceHolder`)}
                    name={'phoneNumber'}
                    keyboardType={'numeric'}
                    inputType={'phoneNumber'}
                    maxLength={10}
                    onChangeText={onChangeText}
                    errorStyle={[
                        styles.customStyle,
                        showPhoneNumberError && styles.errorMessageStyle,
                    ]}
                    showErrorField={showPhoneNumberError}
                    errorMessage={error.phoneNumber}
                />
                <CustomInput
                    value={registerData.email}
                    name={'email'}
                    placeholder={t(`${screenName}.enterEmailPlaceHolder`)}
                    onChangeText={onChangeText}
                    errorStyle={showEmailError ? styles.errorMessageStyle : {}}
                    showErrorField={showEmailError}
                    errorMessage={error.email}
                />
                <CustomInput
                    value={registerData.password}
                    name={'password'}
                    placeholder={t(`${screenName}.enterPasswordPlaceHolder`)}
                    passwordVisible={pVisible}
                    onChangeText={onChangeText}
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

                <View>
                    <View style={styles.checkboxWrapper}>
                        <CheckBox
                            style={styles.checkbox}
                            value={!!registerData.agreeTerms}
                            onValueChange={agreeTerms}
                            boxType={'square'}
                            onCheckColor={colors.white}
                            tintColors={{
                                true: colors.black,
                                false: colors.grey,
                            }}
                            tintColor={colors.grey}
                            onFillColor={colors.black}
                            onTintColor={colors.black}

                        />

                        <Text style={styles.termsTxt}>
                            {`${t(`${screenName}.iAgreeText`)} `}
                            <Text
                                onPress={() =>
                                    onPress('terms_and_condition', 'Terms And Condition')
                                }
                                style={styles.termPrivacy}>
                                {`${t(`${screenName}.termsAndCondition`)} `}
                            </Text>
                            {`${t(`${screenName}.and`)} `}
                            <Text
                                onPress={() => onPress('privacy_policy', 'Privacy Policy')}
                                style={styles.termPrivacy}>
                                {t(`${screenName}.privacyPolicy`)}
                            </Text>
                        </Text>
                    </View>
                    {!!showAgreeTerms && (
                        <Animatable.Text
                            style={[styles.errorText]}
                            useNativeDriver
                            animation={'shake'}>
                            {error.agreeTerms}
                        </Animatable.Text>
                    )}
                </View>
                <CustomButton
                    title={t(`${screenName}.joinUsTitle`)}
                    onPress={onJoinUs}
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
    paddingTop: {
        paddingTop: spacing.SIDE_SPACING,
        flexGrow: 1,
    },
    txtVersion: {
        color: colors.black,
        opacity: 0.43,
        ...fonts.quicksandMedium14,
    },
    termsTxt: {
        color: colors.black,
        ...fonts.quicksandRegular12,
        flex: 1,
        textAlignVertical:'center'
    },
    termPrivacy: {
        ...fonts.quicksandBold12,
        color: colors.black,
    },
    appVersion: {
        flex: 1,
        alignSelf: 'center',
        justifyContent: 'flex-end',
        paddingBottom: spacing.SIDE_SPACING,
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
    errorText: {
        color: colors.red,
        ...fonts.quicksandRegular12,
    },
    checkboxWrapper: {
        flexDirection: 'row',
        justifyContent: 'center',
        marginVertical: heightToDp(1.2)
    },
    checkbox: {
        width: heightToDp(3.2),
        borderWidth: 1,
        height: heightToDp(3.2),
        marginRight: widthToDp(1.2),
    }
});
