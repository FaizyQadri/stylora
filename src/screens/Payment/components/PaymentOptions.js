import {StyleSheet, Text, View} from 'react-native';
import React from 'react';
import fonts from '@constants/fonts';
import colors from '@constants/colors';
import PaymentButton from './PaymentButton';
import spacing from '@constants/spacing';
import {heightToDp} from '@constants/Responsive';
import PropTypes from 'prop-types';
import size from '@constants/size';
import {useLocalization} from 'src/utils/hooks/useLocalization';

const PaymentOptions = ({paymentOption, activeIndex, setActiveIndex}) => {
    // localization start
    const {t} = useLocalization();
    const screenName = 'Payment';

    return (
        <View style={styles.wrapper}>
            <Text style={styles.heading}>{t(`${screenName}.payMethods`)}</Text>
            {paymentOption.map((item, index) => {
                return (
                    <PaymentButton
                        key={index}
                        index={index}
                        activeIndex={activeIndex}
                        setActiveIndex={setActiveIndex}
                        paymentMode={item.type}
                        paymentModeText={item.title}
                    />
                );
            })}
        </View>
    );
};

PaymentOptions.propTypes = {
    paymentOption: PropTypes.array,
    activeIndex: PropTypes.number,
    setActiveIndex: PropTypes.func,
};

export default PaymentOptions;

const styles = StyleSheet.create({
    wrapper: {
        paddingHorizontal: spacing.SIDE_SPACING,
        marginTop: heightToDp(4),
        marginBottom: size.CUSTOM_BUTTON_HEIGHT * 2,
    },
    heading: {
        ...fonts.quicksandMedium14,
        color: colors.black,
    },
});
