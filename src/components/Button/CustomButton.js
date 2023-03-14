import {
    ActivityIndicator,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from 'react-native';
import React from 'react';
import PropTypes from 'prop-types';
import colors from '@constants/colors';
import fonts from '@constants/fonts';
import size from '@constants/size';

const CustomButton = ({
    onPress,
    title,
    style,
    textStyle,
    btnWrapperStyle,
    loader = false,
    loaderStyle = {},
    ...props
}) => {
    return (
        <View style={[styles.wrapper, btnWrapperStyle]}>
            <TouchableOpacity
                onPress={onPress}
                style={[styles.container, style]}
                disabled={loader ? true : false}
                {...props}>
                {!!loader ? (
                    <ActivityIndicator
                        style={[styles.loader, loaderStyle]}
                        size={'small'}
                        color={colors.black}
                    />
                ) : (
                    <Text style={[styles.text, textStyle]}>{title}</Text>
                )}
            </TouchableOpacity>
        </View>
    );
};
CustomButton.propTypes = {
    onPress: PropTypes.func,
    title: PropTypes.string,
    style: PropTypes.object,
    textStyle: PropTypes.object,
    btnWrapperStyle: PropTypes.object,
    loader: PropTypes.bool,
    loaderStyle: PropTypes.object,
};
export default CustomButton;

const styles = StyleSheet.create({
    wrapper: {
        paddingHorizontal: size.CUSTOM_BUTTON_SIDE_SPACING,
        marginVertical: size.CUSTOM_BUTTON_V_SPACING,
        width: '100%',
    },
    container: {
        borderColor: colors.black,
        borderWidth: 0.9,
        width: '100%',
        alignItems: 'center',
        alignSelf: 'center',
        borderRadius: size.CUSTOM_BUTTON_BORDER_RADIUS,
        backgroundColor: colors.white,
        overflow: 'hidden',
        minHeight: size.WISHLIST_BAG_BUTTON_HEIGHT,
        justifyContent:'center',
    },
    text: {
        ...fonts.quicksandMedium14,
        includeFontPadding: false,
        color: colors.black,
    },
});
