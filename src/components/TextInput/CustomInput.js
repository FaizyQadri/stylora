import {
    StyleSheet,
    View,
    TextInput,
    TouchableOpacity,
    Text,
    ActivityIndicator,
} from 'react-native';
import React from 'react';
import PropTypes from 'prop-types';
import EyeClose from '@assets/svg/EyeClose';
import EyeOpen from '@assets/svg/EyeOpen';
import colors from '@constants/colors';
import fonts from '@constants/fonts';
import {heightToDp, widthToDp} from '@constants/Responsive';
import spacing from '@constants/spacing';
import * as Animatable from 'react-native-animatable';

const BTN_HEIGHT = heightToDp(6);

const CustomInput = ({
    value = '',
    placeholder = 'placeHolder',
    passwordVisible,
    onShowPassword = () => null,
    keyboardType = 'default',
    inputType,
    showEye,
    onChangeText = () => null,
    errorStyle = {},
    name,
    showErrorField = false,
    errorMessage = '',
    maxLength,
    editable,
    loader = false,
    loaderStyle = {},
    ...props
}) => {
    const isPhoneNumber = inputType === 'phoneNumber';
    const color = value.length > 0 ? colors.black : colors.grey;
    return (
        <React.Fragment>
            <View style={[styles.container, errorStyle]}>
                {isPhoneNumber && (
                    <View style={[styles.mobile]}>
                        <Text
                            style={[
                                styles.mobileTxt,
                                {color: color, ...fonts.quicksandMedium12},
                            ]}>
                            {'+ 91'}
                        </Text>
                    </View>
                )}
                <TextInput
                    secureTextEntry={passwordVisible}
                    value={value}
                    name={name}
                    maxLength={maxLength}
                    editable={editable}
                    onChangeText={text => onChangeText(name, text)}
                    placeholder={placeholder}
                    placeholderTextColor={colors.grey}
                    keyboardType={keyboardType}
                    style={styles.input}
                    {...props}
                />
                {!!showEye && (
                    <TouchableOpacity
                        style={[styles.eye]}
                        onPress={passwordVisible => onShowPassword(passwordVisible)}>
                        {passwordVisible ? <EyeClose /> : <EyeOpen />}
                    </TouchableOpacity>
                )}
                {loader && (
                    <ActivityIndicator
                        style={[styles.loader, loaderStyle]}
                        size={'small'}
                        color={colors.black}
                    />
                )}
            </View>
            {!!showErrorField && (
                <Animatable.Text
                    style={[styles.errorText]}
                    useNativeDriver
                    animation={'shake'}>
                    {errorMessage}
                </Animatable.Text>
            )}
        </React.Fragment>
    );
};
CustomInput.propTypes = {
    value: PropTypes.any,
    placeholder: PropTypes.string,
    passwordVisible: PropTypes.bool,
    userName: PropTypes.string,
    setUserName: PropTypes.func,
    keyboardType: PropTypes.string,
    inputType: PropTypes.string,
    showEye: PropTypes.bool,
    maxLength: PropTypes.number,
    onChangeText: PropTypes.func,
    onShowPassword: PropTypes.func,
    name: PropTypes.string,
    errorStyle: PropTypes.any,
    showErrorField: PropTypes.bool,
    errorMessage: PropTypes.string,
    editable: PropTypes.bool,
    loaderStyle: PropTypes.object,
    loader: PropTypes.bool,
};
const styles = StyleSheet.create({
    container: {
        backgroundColor: colors.white,
        width: '100%',
        height: BTN_HEIGHT,
        borderColor: colors.black,
        borderWidth: 0.9,
        paddingHorizontal: spacing.SIDE_SPACING,
        marginVertical: spacing.HOME_BRAND_V,
        borderRadius: 2,
    },
    input: {
        flex: 1,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        ...fonts.quicksandRegular12,
    },
    eye: {
        alignSelf: 'center',
        padding: widthToDp(1),
    },
    mobile: {
        alignSelf: 'center',
        paddingRight: widthToDp(2),
        borderRightWidth: 0.9,
        borderRightColor: colors.black,
        marginRight: heightToDp(1),
    },
    mobileTxt: {
        ...fonts.quicksandRegular12,
        alignSelf: 'center',
    },
    errorText: {
        color: colors.red,
        ...fonts.quicksandRegular12,
    },
    loader: {
        alignSelf: 'center',
    },
});
export default CustomInput;
