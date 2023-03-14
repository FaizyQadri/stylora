import {StyleSheet, Text, View} from 'react-native';
import React from 'react';
import colors from '@constants/colors';
import fonts from '@constants/fonts';
import spacing from '@constants/spacing';
import {heightToDp, widthToDp} from '@constants/Responsive';
import PropTypes from 'prop-types';
import {useLocalization} from 'src/utils/hooks/useLocalization';
export default function BillingCard({
    billingDetail,
    bag_total,
    product_discount,
    coupon_discount,
    delivery_charges,
    grand_total,
}) {
    // localization start
    const {t} = useLocalization();
    const common = 'Common';

    const billingData = [
        {name: t(`${common}.billingData.bagTotal`), price: bag_total},
        {name: t(`${common}.billingData.productDisc`), price: product_discount},
        {name: t(`${common}.billingData.couponDisc`), price: coupon_discount},
        {name: t(`${common}.billingData.deliveryCharges`), price: delivery_charges},
        {name: t(`${common}.billingData.grandTotal`), price: grand_total},
    ];
    const lastItem = billingData.length - 1;

    return (
        <View style={styles.wrapper}>
            <View style={styles.main}>
                <Text style={styles.billHeading}>{t(`${common}.billing`)}</Text>
                {billingData.map((val, i) => {
                    const isLastItem = i === lastItem;
                    const couponDisc =
            val.name === 'Coupon Discount' && Number(val.price) > 0;
                    const currencyStyle = couponDisc
                        ? styles.currencyStyle
                        : styles.billdetails;
                    const itemStyle = isLastItem ? styles.grandTotal : styles.billdetails;
                    return (
                        <View key={i} style={styles.billData}>
                            <Text style={itemStyle}>{val.name}</Text>
                            <Text>
                                <Text
                                    style={[
                                        isLastItem && styles.boldCurrency,
                                        couponDisc && currencyStyle,
                                    ]}>
                                    {`${billingDetail?.user_choice_currency_symbol} `}
                                </Text>
                                <Text style={[itemStyle, couponDisc && currencyStyle]}>
                                    {`${val.price}`}
                                </Text>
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
    billingDetail: PropTypes.object,
    bag_total: PropTypes.any,
    product_discount: PropTypes.any,
    coupon_discount: PropTypes.any,
    delivery_charges: PropTypes.any,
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
        ...fonts.quicksandBold14,
        includeFontPadding: false,
        marginBottom: heightToDp(1),
    },
    grandTotal: {
        ...fonts.quicksandBold14,
        color: colors.black,
    },
    billdetails: {
        color: colors.black,
        ...fonts.quicksandRegular12,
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
        backgroundColor: colors.platinum,
        zIndex: -1,
        opacity: 0.2,
    },
    currencyStyle: {
        color: colors.green,
        fontSize: Math.round(widthToDp(3.2)),
    },
    grandTotalCurrency: {
        fontSize: Math.round(widthToDp(3.6)),
    },
    boldCurrency: {
        color: colors.black,
    },
});
