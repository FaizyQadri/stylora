/* eslint-disable react/prop-types */
import {FlatList, StyleSheet, Text, View} from 'react-native';
import React, {useCallback, useEffect, useState} from 'react';
import colors from '@constants/colors';
import CouponCard from './components/CouponCard';
import spacing from '@constants/spacing';
import fonts from '@constants/fonts';
import {heightToDp, widthToDp} from '@constants/Responsive';
import {useCancelToken} from 'src/utils/hooks/useCancelToken';
import OrderServices from '@services/OrderServices';
import {SUCCESS_CODE} from '@api/StatusCodes';
import Loader from '@components/Animation/Loader';
import {useLocalization} from 'src/utils/hooks/useLocalization';

export default function Offers(props) {
    // localization start
    const {t} = useLocalization();
    const screenName = 'Offers';

    const apply = props.route?.params?.apply;
    const {bag_total, product_discount, delivery_charges} = props.route?.params;

    const source = useCancelToken();
    const [coupons, setCoupons] = useState([]);
    const [loader, setLoader] = useState(false);

    const renderItem = useCallback(
        ({item, index}) => {
            return (
                <CouponCard
                    apply={apply}
                    discountTitle={item?.title}
                    minimumDiscount={item?.min_order_amt}
                    maximumDiscount={item?.max_order_amt}
                    expiryDate={item?.end_date}
                    discountPercent={item?.discount_value}
                    couponCode={item?.code}
                    bag_total={bag_total}
                    product_discount={product_discount}
                    delivery_charges={delivery_charges}
                    id={item?.id}
                    index={index}
                />
            );
        },
        [coupons, apply],
    );

    const fetchCoupon = async () => {
        setLoader(true);
        try {
            // eslint-disable-next-line no-undef
            const formdata = new FormData();
            formdata.append('country_id', '1');
            const response = await OrderServices.coupon_listing(formdata, source);
            if (response.data.success === SUCCESS_CODE) {
                let couponsData = response.data.data.result;
                setCoupons(couponsData);
            }
        } catch (error) {
            console.log(error, 'from catch block of fetchCoupon');
        }
        setLoader(false);
    };

    const onRefresh = () => {
        onMounted();
    };

    const onMounted = () => {
        fetchCoupon();
    };

    useEffect(() => {
        onMounted();
    }, []);

    return (
        <React.Fragment>
            {loader ? (
                <Loader />
            ) : (
                <FlatList
                    data={coupons}
                    contentContainerStyle={styles.root}
                    showsVerticalScrollIndicator={false}
                    refreshing={loader}
                    onRefresh={onRefresh}
                    renderItem={renderItem}
                    ItemSeparatorComponent={() => <View style={styles.itemSeprator} />}
                    ListHeaderComponent={() => {
                        return (
                            <View style={styles.headerWrapper}>
                                <Text style={styles.heading}>{t(`${screenName}.unlock`)}</Text>
                            </View>
                        );
                    }}
                />
            )}
        </React.Fragment>
    );
}

const styles = StyleSheet.create({
    root: {
        flexGrow: 1,
        paddingBottom: widthToDp(8),
    },
    itemSeprator: {
        padding: widthToDp(2),
    },
    heading: {
        ...fonts.quicksandMedium16,
        color: colors.black,
    },
    headerWrapper: {
        height: heightToDp(5),
        justifyContent: 'center',
        paddingHorizontal: spacing.ICON_PADDING,
    },
});
