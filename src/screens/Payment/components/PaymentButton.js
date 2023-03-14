import {Pressable, StyleSheet, Text} from 'react-native';
import React, {useState} from 'react';
import fonts from '@constants/fonts';
import colors from '@constants/colors';
import {heightToDp, widthToDp} from '@constants/Responsive';
import spacing from '@constants/spacing';
import RadioButton from '@components/Button/RadioButton';
import PropTypes from 'prop-types';
import size from '@constants/size';

const RADIO_BTN_SIZE = widthToDp(3);

const PaymentButton = ({
    activeIndex,
    index,
    setActiveIndex,
    paymentModeText,
}) => {
    const [selected, setSelected] = useState(false);
    const onToggle = () => {
        setSelected(!selected);
        setActiveIndex(index);
    };
    return (
        <Pressable
            android_ripple={{
                borderless: false,
                foreground: true,
                color: colors.black_ripple_color,
            }}
            onPress={onToggle}
            style={styles.container}>
            <RadioButton selected={index === activeIndex} />
            <Text style={styles.paymentTypeText}>{paymentModeText}</Text>
        </Pressable>
    );
};

PaymentButton.propTypes = {
    activeIndex: PropTypes.number,
    index: PropTypes.number,
    setActiveIndex: PropTypes.func,
    paymentModeText: PropTypes.string,
};

export default PaymentButton;

const styles = StyleSheet.create({
    container: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingHorizontal: spacing.SIDE_SPACING,
        borderWidth: 0.5,
        borderColor: colors.black,
        paddingVertical: heightToDp(0.6),
        marginTop: heightToDp(2),
        borderRadius: widthToDp(1),
        minHeight:size.PAYMENT_BUTTON_HEIGHT
    },
    paymentTypeText: {
        ...fonts.quicksandRegular14,
        color: colors.black,
        flex: 1,
        marginLeft: widthToDp(4),
    },
    radioBtn: {
        width: RADIO_BTN_SIZE,
        height: RADIO_BTN_SIZE,
        borderRadius: RADIO_BTN_SIZE / 2,
        borderWidth: 1,
    },
});
