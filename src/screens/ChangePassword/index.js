import {StyleSheet, View, ScrollView} from 'react-native';
import React, {useEffect, useState} from 'react';
import colors from '@constants/colors';
import spacing from '@constants/spacing';
import CustomInput from '@components/TextInput/CustomInput';
import CustomButton from '@components/Button/CustomButton';
import {useLoader} from 'src/utils/hooks/useLoader';
import {SUCCESS_CODE} from '@api/StatusCodes';
import UserDetailServices from '@services/UserDetailServices';
import {useCancelToken} from 'src/utils/hooks/useCancelToken';
import {useNavigation} from '@react-navigation/native';
import {showToast} from 'src/helpers/utility';
import {useLocalization} from 'src/utils/hooks/useLocalization';

export default function ChangePassword() {
    // localization start
    const {t} = useLocalization();
    const screenName = 'ChangePassword';
    const common = 'Common';

    const source = useCancelToken();
    const [changePassword, setChangePassword] = useLoader('change_password');
    const navigation = useNavigation();

    const [password, setPassword] = useState({
        currentPassword: '',
        newPassword: '',
        confirmPassword: '',
    });
    const [error, setError] = useState({
        currentPassword: '',
        newPassword: '',
        confirmPassword: '',
    });
    const [startFormValidation, setStartFormValidation] = useState(false);
    const [passwordVisible, setPasswordVisible] = useState({
        currentPassword: true,
        newPassword: true,
        confirmPassword: true,
    });

    const showCurrentPasswordError =
    !!error.currentPassword && startFormValidation ? true : false;

    const showNewPasswordError =
    !!error.newPassword && startFormValidation ? true : false;

    const showConfirmPasswordError =
    !!error.confirmPassword && startFormValidation ? true : false;

    const checkPasswordValidation = () => {
        let isValid = true;
        const {currentPassword, newPassword, confirmPassword} = password;
        const cloneError = Object.assign({}, error);

        if (!currentPassword) {
            isValid = false;
            cloneError.currentPassword = t(`${screenName}.currPassErr`);
        } else if (currentPassword.length < 8) {
            isValid = false;
            cloneError.currentPassword = t(`${common}.errors.passwordLengthErr`);
        } else {
            cloneError.currentPassword = '';
        }

        if (!newPassword) {
            isValid = false;
            cloneError.newPassword = t(`${screenName}.newPassErr`);
        } else if (newPassword.length < 8) {
            isValid = false;
            cloneError.newPassword = t(`${common}.errors.passwordLengthErr`);
        } else {
            cloneError.newPassword = '';
        }

        if (!confirmPassword) {
            isValid = false;
            cloneError.confirmPassword = t(`${screenName}.confirmPassErr`);
        } else if (confirmPassword.length < 8) {
            isValid = false;
            cloneError.confirmPassword = t(`${common}.errors.passwordLengthErr`);
        } else {
            cloneError.confirmPassword = '';
        }

        setStartFormValidation(true);
        setError(cloneError);
        return isValid;
    };

    const onConfirmPassword = async () => {
        const canMakeNetworkRequest = checkPasswordValidation();
        if (!canMakeNetworkRequest) return;
        setChangePassword(true);
        try {
            // eslint-disable-next-line no-undef
            const formdata = new FormData();
            formdata.append('current_password', password.currentPassword);
            formdata.append('new_password', password.newPassword);
            formdata.append('confirm_password', password.confirmPassword);
            formdata.append('country_id', '1');
            const response = await UserDetailServices.change_password_api(
                formdata,
                source,
            );
            showToast(response.data.message);
            if (response.data.success === SUCCESS_CODE) {
                let newPassword = response.data.data;
                setPassword({...newPassword});
                navigation.goBack();
            }
        } catch (error) {
            console.log(error, 'from catch of onConfirmPassword method');
        }
        setChangePassword(false);
    };

    const onChangeText = (name, value) => {
        setPassword({...password, [name]: value});
    };

    const onShowPassword = (name, value) => {
        setPasswordVisible({...passwordVisible, [name]: !value});
    };

    useEffect(() => {
        if (!startFormValidation) return;
        checkPasswordValidation();
    }, [password]);

    return (
        <ScrollView
            contentContainerStyle={styles.root}
            keyboardShouldPersistTaps="always">
            <CustomInput
                value={password.currentPassword}
                name={'currentPassword'}
                placeholder={t(`${screenName}.enterCurrentPasswordPlaceholder`)}
                passwordVisible={passwordVisible.currentPassword}
                onChangeText={onChangeText}
                inputType={'password'}
                onShowPassword={() =>
                    onShowPassword('currentPassword', passwordVisible.currentPassword)
                }
                showEye={true}
                errorStyle={[
                    styles.customStyle,
                    showCurrentPasswordError && styles.errorMessageStyle,
                ]}
                showErrorField={showCurrentPasswordError ? true : false}
                errorMessage={error.currentPassword}
            />

            <CustomInput
                value={password.newPassword}
                name={'newPassword'}
                placeholder={t(`${screenName}.enterNewPasswordPlaceholder`)}
                passwordVisible={passwordVisible.newPassword}
                onChangeText={onChangeText}
                inputType={'password'}
                onShowPassword={() =>
                    onShowPassword('newPassword', passwordVisible.newPassword)
                }
                showEye={true}
                errorStyle={[
                    styles.customStyle,
                    showNewPasswordError && styles.errorMessageStyle,
                ]}
                showErrorField={showNewPasswordError ? true : false}
                errorMessage={error.newPassword}
            />

            <CustomInput
                value={password.confirmPassword}
                name={'confirmPassword'}
                placeholder={t(`${screenName}.enterConfirmPasswordPlaceholder`)}
                passwordVisible={passwordVisible.confirmPassword}
                onChangeText={onChangeText}
                inputType={'password'}
                onShowPassword={() =>
                    onShowPassword('confirmPassword', passwordVisible.confirmPassword)
                }
                showEye={true}
                errorStyle={[
                    styles.customStyle,
                    showConfirmPasswordError && styles.errorMessageStyle,
                ]}
                showErrorField={showConfirmPasswordError ? true : false}
                errorMessage={error.confirmPassword}
            />

            <View style={{flex: 1}} />

            <CustomButton
                title={t(`${screenName}.changePasswordBtn`)}
                loader={changePassword}
                onPress={onConfirmPassword}
            />
        </ScrollView>
    );
}

const styles = StyleSheet.create({
    root: {
        flexGrow: 1,
        backgroundColor: colors.white,
        paddingHorizontal: spacing.SIDE_SPACING,
    },
    errorMessageStyle: {
        borderWidth: 0.9,
        borderColor: colors.red,
    },
    customStyle: {
        backgroundColor: colors.white,
        width: '100%',
        flexDirection: 'row',
    },
});
