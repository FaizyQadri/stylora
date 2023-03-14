import { StyleSheet, Text, View } from 'react-native';
import React, { useCallback, useState } from 'react';
import fonts from '@constants/fonts';
import colors from '@constants/colors';
import spacing from '@constants/spacing';
import { heightToDp, widthToDp } from '@constants/Responsive';
import DownWardArrow from '@assets/svg/DownWardArrow';
import PropTypes from 'prop-types';
import { TouchableOpacity } from 'react-native';
import { FlatList } from 'react-native';
import OrderCard from './card/OrderCard';
import { isArray } from 'lodash';
import { useLocalization } from 'src/utils/hooks/useLocalization';

const ICON_SIZE = widthToDp(3);

const OrderSummaryStrip = ({ orders, grandTotal, currency_symbol }) => {
    // localization start
    const { t } = useLocalization();
    const screenName = 'Payment';

    const [visible, setVisible] = useState(true);
    const rotateX = { transform: [{ rotateX: visible ? '180deg' : '0deg' }] };
    const renderItem = useCallback(
        ({ item }) => {
            const image = isArray(item?.detail?.images)
                ? item?.detail?.images[0]
                : '';
            const product_name = item?.detail?.product_name;
            const product_quantity = item?.product_quantity || '';
            const discount = item.detail?.discount || '';
            const discount_type = item.detail?.discount_type === 'percent' ? '%' : '';
            const discounted_price = item.detail?.discounted_price || 0;
            const sale_price = item?.detail?.sale_price || '';
            const selectedColor = isArray(
                item.detail.selected_attribute_values?.Color,
            )
                ? item.detail.selected_attribute_values?.Color[0]
                : {};
            const selectedSize = isArray(item.detail.selected_attribute_values?.Size)
                ? item.detail.selected_attribute_values?.Size[0]
                : isArray(item.detail.selected_attribute_values?.Sizes)
                    ? item.detail.selected_attribute_values?.Sizes[0]
                    : {};
            const loader = item?.loader || false;
            return (
                <OrderCard
                    image={String(image)}
                    product_name={product_name}
                    selectedColor={selectedColor}
                    selectedSize={selectedSize}
                    product_quantity={product_quantity}
                    sale_price={String(sale_price)}
                    discount={String(discount)}
                    discount_type={discount_type}
                    discounted_price={String(discounted_price)}
                    loader={loader}
                    showStrikethroughPrice={!!Number(discount)}
                />
            );
        },
        [visible, orders],
    );

    const showOrders = () => {
        setVisible(!visible);
    };

    return (
        <View>
            <View style={styles.wrapper}>
                <View style={styles.container}>
                    <TouchableOpacity style={styles.orderSummary} onPress={showOrders}>
                        <Text style={styles.titleText}>
                            {t(`${screenName}.orderSummary`)}
                        </Text>
                        <View style={[styles.dropDown, rotateX]}>
                            <DownWardArrow width={ICON_SIZE} height={ICON_SIZE} />
                        </View>
                    </TouchableOpacity>
                    <View style={styles.amountTextWrapper}>
                        <Text style={styles.amountText}>
                            {`${currency_symbol} ${grandTotal}`}
                        </Text>
                    </View>
                </View>
                <View style={styles.bgProvider} />
            </View>
            {visible && <FlatList data={orders} renderItem={renderItem} />}
        </View>
    );
};

OrderSummaryStrip.propTypes = {
    grandTotal: PropTypes.number,
    orders: PropTypes.array,
    currency_symbol: PropTypes.any,
};

export default OrderSummaryStrip;

const styles = StyleSheet.create({
    wrapper: {
        paddingBottom: spacing.HOME_BRAND_V,
    },
    orderSummary: {
        flexDirection: 'row',
    },
    container: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingHorizontal: spacing.SIDE_SPACING,
        paddingVertical: heightToDp(2),
    },
    titleText: {
        ...fonts.quicksandMedium14,
        color: colors.black,
        marginRight: widthToDp(3),
    },
    amountTextWrapper: {
        flex: 1,
        alignItems: 'flex-end',
        justifyContent: 'center',
    },
    amountText: {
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
    },
    dropDown: {
        alignSelf: 'center',
        top: 2,
        padding: widthToDp(1),
    },
});
