import {
    ActivityIndicator,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from 'react-native';
import React from 'react';
import colors from '@constants/colors';
import fonts from '@constants/fonts';
import size from '@constants/size';
import { widthToDp } from '@constants/Responsive';
import PropTypes from 'prop-types';
import { removeDecimals, showToast } from 'src/helpers/utility';
import { useNavigation } from '@react-navigation/native';
import { setAppliedCoupon } from '@redux/slice/OrderSlice';
import { useDispatch, useSelector } from 'react-redux';
import OrderServices from '@services/OrderServices';
import { SUCCESS_CODE } from '@api/StatusCodes';
import { useCancelToken } from 'src/utils/hooks/useCancelToken';
import { getMyBagInfo, setMyBagInfo } from '@redux/slice/MyBagSlice';
import { symbols } from '@constants/symbols';
import { useLoader } from 'src/utils/hooks/useLoader';
import { useLocalization } from 'src/utils/hooks/useLocalization';

export default function CouponCard({
    discountTitle,
    expiryDate,
    discountPercent,
    minimumDiscount,
    maximumDiscount,
    couponCode,
    apply,
    bag_total,
    product_discount,
    delivery_charges,
    index,
}) {
    // localization start
    const { t } = useLocalization();
    const screenName = 'Offers';
    const common = 'Common';

    const dispatch = useDispatch();
    const source = useCancelToken();
    const navigation = useNavigation();
    const myBag = useSelector(getMyBagInfo);
    const [applyCouponLoader, setApplyCouponLoader] = useLoader(
        `aplly_coupon_${index}`,
    );
    const applyCoupon = data => {
        const dataToBeSave = {
            appliedCoupon: {
                discountTitle,
                minimumDiscount,
                maximumDiscount,
                couponCode,
            },
        };

        dispatch(setAppliedCoupon(dataToBeSave));
        const cloneMyBag = {
            ...myBag,
            ...data,
        };
        dispatch(setMyBagInfo({ myBagInfo: cloneMyBag }));
        navigation.navigate('BottomTabs', {
            screen: 'MyBag',
        });
    };

    const checkCoupon = async () => {
        setApplyCouponLoader(true);
        try {
            // eslint-disable-next-line no-undef
            const formdata = new FormData();
            formdata.append('country_id', '1');
            formdata.append('coupon_code', couponCode);
            formdata.append('bag_total', bag_total);
            formdata.append('product_discount', product_discount);
            formdata.append('delivery_charges', delivery_charges);
            const response = await OrderServices.check_coupon(formdata, source);
            showToast(response.data.message);
            if (response.data.success === SUCCESS_CODE) {
                const appliedCouponData = response.data.data;
                applyCoupon(appliedCouponData);
            }
        } catch (error) {
            console.log(error, 'from catch block of checkCoupon');
        }
        setApplyCouponLoader(false);
    };

    const viewTerms = () => {
        navigation.navigate('UserGeneralInfo', {
            info_type: 'coupons_terms_and_condition',
            heading: t(`${screenName}.termsNcond`),
        });
    };
    return (
        <View style={styles.root}>
            <View style={styles.wrapper}>
                <View style={styles.percentWrapper}>
                    <Text style={styles.percentText}>
                        {`${removeDecimals(discountPercent)}%`}
                    </Text>
                    <Text style={styles.percentText}>{t(`${common}.off`)}</Text>
                </View>
                <View style={styles.codeWrapper}>
                    <View style={styles.wrapper}>
                        <Text numberOfLines={2}>
                            <Text style={styles.regiarText}>
                                {t(`${screenName}.minPurchase`)}
                            </Text>
                            <Text numberOfLines={2} style={styles.boldtext}>
                                {`${symbols.INDIAN_RUPEE} ${removeDecimals(minimumDiscount)}`}
                            </Text>
                        </Text>
                    </View>
                    <View style={styles.wrapper}>
                        <Text numberOfLines={2}>
                            <Text style={styles.regiarText}>{t(`${screenName}.maxDisc`)}</Text>
                            <Text style={styles.boldtext}>
                                {`${symbols.INDIAN_RUPEE} ${removeDecimals(maximumDiscount)}`}
                            </Text>
                        </Text>
                    </View>
                    <View style={styles.wrapper}>
                        <Text numberOfLines={2}>
                            <Text style={styles.regiarText}>{t(`${screenName}.code`)}</Text>
                            <Text style={styles.boldtext}>{`${couponCode}`}</Text>
                        </Text>
                    </View>
                    <Text numberOfLines={1} onPress={viewTerms} style={styles.termsNcond}>
                        {t(`${screenName}.view`)}
                    </Text>
                </View>
            </View>
            <View style={styles.expiryWrapper}>
                <View style={styles.wrapper}>
                    <Text numberOfLines={1}>
                        <Text style={styles.regiarText}>{t(`${screenName}.expiry`)}</Text>
                        <Text style={styles.boldtext}>{expiryDate}</Text>
                    </Text>
                </View>
                {apply && (
                    <TouchableOpacity
                        onPress={checkCoupon}
                        activeOpacity={0.5}
                        style={styles.applyBtn}>
                        <Text style={styles.applyBtnText}>
                            {applyCouponLoader ? (
                                <ActivityIndicator color={colors.white} />
                            ) : (
                                t(`${screenName}.apply`)
                            )}
                        </Text>
                    </TouchableOpacity>
                )}
            </View>
        </View>
    );
}

CouponCard.propTypes = {
    discountTitle: PropTypes.string,
    expiryDate: PropTypes.string,
    discountPercent: PropTypes.string,
    minimumDiscount: PropTypes.string,
    couponCode: PropTypes.string,
    apply: PropTypes.string,
    maximumDiscount: PropTypes.string,
    product_discount: PropTypes.any,
    bag_total: PropTypes.number,
    delivery_charges: PropTypes.number,
    setLoader: PropTypes.func,
    id: PropTypes.number,
    index: PropTypes.number,
};

const styles = StyleSheet.create({
    root: {},
    wrapper: {
        flexDirection: 'row',
        alignContent: 'center',
        flex: 1,
    },
    percentWrapper: {
        backgroundColor: colors.white,
        justifyContent: 'center',
        alignItems: 'center',
        flex: 0.4,
        height: '100%',
        marginRight: 1,
    },
    percentText: {
        ...fonts.quicksandMedium18,
        color: colors.darkGreen,
    },
    codeWrapper: {
        backgroundColor: colors.white,
        justifyContent: 'center',
        padding: widthToDp(4),
        flex: 1,
    },
    regiarText: {
        ...fonts.quicksandRegular12,
        color: colors.black,
    },
    termsNcond: {
        ...fonts.quicksandMedium14,
        color: colors.black,
        textDecorationLine: 'underline',
    },
    boldtext: {
        ...fonts.quicksandMedium14,
        color: colors.black,
    },
    expiryWrapper: {
        backgroundColor: colors.white,
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginTop: 1,
        padding: widthToDp(3),
        flex: 1,
    },
    applyBtn: {
        backgroundColor: colors.black,
        borderRadius: size.CUSTOM_BUTTON_BORDER_RADIUS,
        justifyContent: 'center',
        alignContent: 'center',
        paddingHorizontal: widthToDp(3),
        paddingVertical: widthToDp(1),
    },
    applyBtnText: {
        color: colors.white,
        ...fonts.quicksandMedium12,
        textAlignVertical: 'center',
        textAlign: 'center',
        alignSelf: 'center',
        includeFontPadding: false,
    },
});
