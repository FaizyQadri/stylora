import {View, StyleSheet, Text} from 'react-native';
import React, {useEffect, useState} from 'react';
import CustomButton from '@components/Button/CustomButton';
import CustomInput from '@components/TextInput/CustomInput';
import PropTypes from 'prop-types';
import colors from '@constants/colors';
import spacing from '@constants/spacing';
import {regex} from '@constants/regex';
import AuthenticationServices from '@services/AuthenticationServices';
import {showToast} from 'src/helpers/utility';
import {SUCCESS_CODE} from '@api/StatusCodes';
import {useCancelToken} from 'src/utils/hooks/useCancelToken';
import {useLoader} from 'src/utils/hooks/useLoader';
import fonts from '@constants/fonts';
import {widthToDp} from '@constants/Responsive';
import {useLocalization} from 'src/utils/hooks/useLocalization';

export default function ForgetPaswword() {
    // localization start
    const {t} = useLocalization();
    const screenName = 'ForgetPaswword';
    const common = 'Common';

    const source = useCancelToken();
    const [loader, setLoader] = useLoader('forgot_password');
    const [checkEmail, setCheckEmail] = useState({
        email: '',
        message: '',
    });
    const [error, setError] = useState({
        email: '',
    });
    const [startFormValidation, setStartFormValidation] = useState(false);
    const showEmailError = !!error.email && startFormValidation ? true : false;

    const onChangeText = (name, value) =>
        setCheckEmail({...checkEmail, [name]: value});

    const handleFormValidation = () => {
        let isValid = true;
        const {email} = checkEmail;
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

        setStartFormValidation(true);
        setError(cloneError);
        return isValid;
    };

    const onForgetPassword = async () => {
        const canMakeNetworkRequest = handleFormValidation();
        if (!canMakeNetworkRequest) return;
        try {
            // eslint-disable-next-line no-undef
            const formdata = new FormData();
            formdata.append('email', checkEmail.email);
            formdata.append('country_id', '1');
            setLoader(true);
            const response = await AuthenticationServices.forgot_password_api(
                formdata,
                source,
            );
            setLoader(false);
            showToast(response.data.message);

            if (response.data.success === SUCCESS_CODE) {
                setCheckEmail({
                    ...checkEmail,
                    message: response.data.message,
                });
            }
        } catch (error) {
            console.log(error, 'from catch of onLogin method');
            setLoader(false);
        }
    };

    useEffect(() => {
        if (!startFormValidation) return;
        handleFormValidation();
    }, [checkEmail]);

    return (
        <View style={styles.root}>
            <CustomInput
                value={checkEmail.email}
                name={'email'}
                placeholder={t(`${screenName}.enterEmail`)}
                onChangeText={onChangeText}
                errorStyle={showEmailError ? styles.errorMessageStyle : {}}
                showErrorField={showEmailError}
                errorMessage={error.email}
            />
            <Text style={styles.resetText}>{checkEmail.message}</Text>
            <View style={styles.empty} />
            <View style={styles.absoluteWrapper}>
                <CustomButton
                    title={t(`${screenName}.proceed`)}
                    loader={loader}
                    onPress={onForgetPassword}
                />
            </View>
        </View>
    );
}

ForgetPaswword.propTypes = {
    setForgetPassword: PropTypes.func,
    forgetPassword: PropTypes.bool,
};

const styles = StyleSheet.create({
    root: {
        backgroundColor: colors.white,
        paddingHorizontal: spacing.SIDE_SPACING,
        flex: 1,
    },
    empty: {
        flex: 1,
    },
    absoluteWrapper: {
        zIndex: 1,
        alignItems: 'flex-end',
        width: '100%',
    },
    errorMessageStyle: {
        borderWidth: 0.9,
        borderColor: colors.red,
    },
    resetText: {
        ...fonts.quicksandMedium14,
        color: colors.darkGreen,
        marginTop: widthToDp(1),
    },
});
