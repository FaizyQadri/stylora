import {StyleSheet, Text, View} from 'react-native';
import React from 'react';
import fonts from '@constants/fonts';
import colors from '@constants/colors';
import spacing from '@constants/spacing';
import OrderTacker from '../OrderTacker';
import PropTypes from 'prop-types';
import {useLocalization} from 'src/utils/hooks/useLocalization';

export default function OrderStatusCard({createdAt, order_status}) {
    // localization start
    const {t} = useLocalization();
    const screenName = 'OrderDetails';

    return (
        <View style={styles.wrapper}>
            <View style={styles.main}>
                <View style={styles.header}>
                    <Text style={styles.orderStatus}>
                        {t(`${screenName}.orderStatus`)}
                    </Text>
                    <Text style={styles.dateFont}>{createdAt ?? ''}</Text>
                </View>
                <View style={{marginBottom: spacing.ICON_PADDING}}>
                    <Text style={styles.estimated}>{t(`${screenName}.estTime`)}</Text>
                </View>
                <OrderTacker order_status={order_status} />
            </View>
            <View style={styles.bgProvider} />
        </View>
    );
}

OrderStatusCard.propTypes = {
    createdAt: PropTypes.string,
    order_status: PropTypes.string,
};

const styles = StyleSheet.create({
    wrapper: {
        marginVertical: spacing.ICON_PADDING,
    },
    main: {
        padding: spacing.SIDE_SPACING,
    },
    header: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: spacing.ICON_PADDING,
    },
    orderStatus: {
        ...fonts.quicksandMedium14,
        color: colors.black,
    },
    dateFont: {
        ...fonts.quicksandRegular11,
        color: colors.grey,
    },
    estimated: {
        color: colors.black,
        ...fonts.quicksandRegular12,
    },
    bgProvider: {
        position: 'absolute',
        width: '100%',
        height: '100%',
        backgroundColor: colors.lotion,
        zIndex: -1,
    },
});
