import {StyleSheet, Text, View} from 'react-native';
import React from 'react';
import fonts from '@constants/fonts';
import colors from '@constants/colors';
import spacing from '@constants/spacing';
import {heightToDp} from '@constants/Responsive';
import PropTypes from 'prop-types';
import {useLocalization} from 'src/utils/hooks/useLocalization';

const OrderSummaryStrip = ({orderId, deliveryStatus}) => {
    // localization start
    const {t} = useLocalization();
    const screenName = 'Common';

    let Status;
    if (!!deliveryStatus) {
        Status = deliveryStatus[0].toUpperCase() + deliveryStatus.slice(1);
    }
    return (
        <View style={styles.wrapper}>
            <View style={styles.container}>
                <Text style={styles.titleText}>
                    {`${t(`${screenName}.orderId`)} ${orderId}`}
                </Text>
                <Text style={styles.titleText}>{Status ?? ''}</Text>
            </View>
            <View style={styles.bgProvider} />
        </View>
    );
};

OrderSummaryStrip.propTypes = {
    orderId: PropTypes.string,
    deliveryStatus: PropTypes.string,
};

export default OrderSummaryStrip;

const styles = StyleSheet.create({
    wrapper: {
        paddingBottom: spacing.HOME_BRAND_V,
    },
    container: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingHorizontal: spacing.SIDE_SPACING,
        paddingVertical: heightToDp(2),
    },
    titleText: {
        ...fonts.quicksandMedium14,
        color: colors.black,
    },
    bgProvider: {
        position: 'absolute',
        width: '100%',
        height: '100%',
        backgroundColor: colors.yellow,
        zIndex: -1,
        opacity: 0.2,
    // ...StyleSheet.absoluteFill,
    },
});
