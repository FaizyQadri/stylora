import {StyleSheet, Text, View} from 'react-native';
import React from 'react';
import colors from '@constants/colors';
import fonts from '@constants/fonts';
import spacing from '@constants/spacing';
import {heightToDp, widthToDp} from '@constants/Responsive';
import PropTypes from 'prop-types';
import {useLocalization} from 'src/utils/hooks/useLocalization';

export default function BillingCard({
    currency_symbol,
    bag_total,
    product_discount_amount,
    coupon_discount,
    delivery_charge,
    grand_total,
}) {
    // localization start
    const {t} = useLocalization();
    const common = 'Common';

    const billingData = [
        {
            name: t(`${common}.billingData.bagTotal`),
            price: bag_total,
        },
        {
            name: t(`${common}.billingData.productDisc`),
            price: product_discount_amount,
        },
        {
            name: t(`${common}.billingData.couponDisc`),
            price: coupon_discount,
        },
        {
            name: t(`${common}.billingData.deliveryCharges`),
            price: delivery_charge,
        },
        {
            name: t(`${common}.billingData.grandTotal`),
            price: grand_total,
        },
    ];
    const lastItem = billingData.length - 1;

    return (
        <View style={styles.wrapper}>
            <View style={styles.main}>
                <Text style={styles.billHeading}>{t(`${common}.billing`)}</Text>
                {billingData.map((val, i) => {
                    const isLastItem = i === lastItem;
                    const itemStyle = isLastItem ? styles.grandTotal : styles.billdetails;
                    return (
                        <View key={i} style={styles.billData}>
                            <Text style={itemStyle}>{val.name}</Text>
                            <Text style={[isLastItem && styles.boldCurrency]}>
                                <Text>{`${currency_symbol} `}</Text>
                                <Text style={itemStyle}>{`${val.price}`}</Text>
                            </Text>
                        </View>
                    );
                })}
            </View>
            <View style={styles.bgProvider} />
        </View>
    );
}

BillingCard.propTypes = {
    currency_symbol: PropTypes.any,
    bag_total: PropTypes.any,
    product_discount_amount: PropTypes.string,
    coupon_discount: PropTypes.any,
    delivery_charge: PropTypes.any,
    grand_total: PropTypes.any,
};

const styles = StyleSheet.create({
    wrapper: {
        marginVertical: spacing.ORDER_DETAIL_V,
    },
    main: {
        justifyContent: 'space-between',
        padding: spacing.SIDE_SPACING,
    },
    billHeading: {
        color: colors.black,
        ...fonts.quicksandMedium16,
        marginBottom: heightToDp(1),
    },
    grandTotal: {
        ...fonts.quicksandMedium16,
        color: colors.black,
    },
    billdetails: {
        color: colors.grey,
        ...fonts.quicksandMedium14,
        marginBottom: heightToDp(1),
    },
    billData: {
        flexDirection: 'row',
        justifyContent: 'space-between',
    },
    bgProvider: {
        position: 'absolute',
        width: '100%',
        height: '100%',
        backgroundColor: colors.lotion,
        zIndex: -1,
    },
    currencyStyle: {
        color: colors.black,
        fontSize: Math.round(widthToDp(3.2)),
    },
    grandTotalCurrency: {
        fontSize: Math.round(widthToDp(3.6)),
    },
    boldCurrency: {
        color: colors.black,
    },
});
