import {StyleSheet, Text, View} from 'react-native';
import React from 'react';
import fonts from '@constants/fonts';
import colors from '@constants/colors';
import spacing from '@constants/spacing';
import PropTypes from 'prop-types';
import {useLocalization} from 'src/utils/hooks/useLocalization';

export default function OrderDetails({orderId, orderCreateTime}) {
    // localization start
    const {t} = useLocalization();
    const common = 'Common';

    return (
        <View style={styles.wrapper}>
            <Text style={styles.orderId}>
                {`${t(`${common}.orderId`)} ${orderId}`}
            </Text>
            <Text style={styles.orderDate}>{orderCreateTime}</Text>
        </View>
    );
}

OrderDetails.propTypes = {
    orderId: PropTypes.string,
    orderCreateTime: PropTypes.string,
};

const styles = StyleSheet.create({
    wrapper: {
        marginTop: spacing.ORDER_DETAIL_V,
    },
    orderId: {
        ...fonts.quicksandMedium14,
        color: colors.black,
    },
    orderDate: {
        ...fonts.quicksandRegular12,
        color: colors.grey,
        paddingTop: spacing.HOME_BRAND_V,
    },
});
