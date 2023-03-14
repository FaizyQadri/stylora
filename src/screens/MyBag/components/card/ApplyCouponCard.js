import {StyleSheet, Text, TouchableOpacity, View} from 'react-native';
import React from 'react';
import spacing from '@constants/spacing';
import colors from '@constants/colors';
import fonts from '@constants/fonts';
import {heightToDp, widthToDp} from '@constants/Responsive';
import {useNavigation} from '@react-navigation/native';
import {getAppliedCoupon, initAppliedCoupon} from '@redux/slice/OrderSlice';
import {useDispatch, useSelector} from 'react-redux';
import DeleteIcon2 from '@assets/svg/DeleteIcon2';
import ForwardArrow from '@assets/svg/ForwardArrow';
import PropTypes from 'prop-types';
import {usePageReloader} from 'src/utils/hooks/usePageReloader';
import {guestAccess} from '@constants/staticData';
import {useAccessToken} from 'src/utils/hooks/useAccessToken';
import {useLoginPopup} from 'src/utils/hooks/useLoginPopup';
import {useLocalization} from 'src/utils/hooks/useLocalization';

const ICON_SIZE = heightToDp(2);

export default function ApplyCouponCard({
    bag_total,
    product_discount,
    delivery_charges,
}) {
    // localization start
    const {t} = useLocalization();
    const screenName = 'MyBag';

    const {reloadPrevScreen: setReloadMyBag} = usePageReloader('', 'MyBag');
    const dispatch = useDispatch();
    const {openPopup} = useLoginPopup();
    const selectedCoupon = useSelector(getAppliedCoupon);
    const navigation = useNavigation();
    const isCouponSelected = Object.keys(selectedCoupon).length > 0;

    const onRemoveCoupon = () => {
        dispatch(initAppliedCoupon());
        setReloadMyBag();
    };
    const onAppyCouponButton = () => {
        if (!guestAccess.canCheckout && !useAccessToken()) {
            openPopup();
            return;
        }
        Object.keys(selectedCoupon).length > 0
            ? false
            : navigation.navigate('Offers', {
                apply: 'apply',
                bag_total,
                product_discount,
                delivery_charges,
            });
    };
    return (
        <View style={styles.wrapper}>
            <TouchableOpacity
                activeOpacity={Object.keys(selectedCoupon).length > 0 ? 1 : 0}
                onPress={onAppyCouponButton}>
                <View style={styles.container}>
                    <Text style={styles.couponText}>
                        {selectedCoupon?.couponCode ?? t(`${screenName}.applyCoupon`)}
                    </Text>
                    {isCouponSelected ? (
                        <TouchableOpacity style={styles.deleteBtn} onPress={onRemoveCoupon}>
                            <DeleteIcon2 />
                        </TouchableOpacity>
                    ) : (
                        <ForwardArrow width={ICON_SIZE} height={ICON_SIZE} />
                    )}
                </View>
            </TouchableOpacity>
            <View style={styles.bgProvider} />
        </View>
    );
}

ApplyCouponCard.propTypes = {
    bag_total: PropTypes.any,
    product_discount: PropTypes.any,
    delivery_charges: PropTypes.any,
};

const styles = StyleSheet.create({
    wrapper: {
        marginTop: heightToDp(3),
    },
    container: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingVertical: heightToDp(2),
        flex: 1,
        paddingHorizontal: spacing.SIDE_SPACING,
    },
    couponText: {
        ...fonts.quicksandBold14,
        color: colors.black,
        includeFontPadding: false,
    },
    bgProvider: {
        position: 'absolute',
        width: '100%',
        height: '100%',
        backgroundColor: colors.platinum,
        zIndex: -1,
        opacity: 0.2,
        flex: 1,
    },
    deleteBtn: {
        padding: widthToDp(1),
    },
});
