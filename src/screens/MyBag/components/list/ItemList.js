import {View, FlatList, StyleSheet, Text} from 'react-native';
import React, {useCallback} from 'react';
import ItemCard from '../card/ItemCard';
import ApplyCouponCard from '../card/ApplyCouponCard';
import BillingCard from '../card/BillingCard';
import CustomButton from '@button/CustomButton';
import {heightToDp, widthToDp} from '@constants/Responsive';
import fonts from '@constants/fonts';
import colors from '@constants/colors';
import OrderSummaryStrip from '../OrderSummaryStrip';
import size from '@constants/size';
import PropTypes from 'prop-types';
import Empty from '@components/Empty/Empty';
import NoItems from '@assets/svg/NoItems';
import spacing from '@constants/spacing';
import {useNavigation} from '@react-navigation/native';
import {isArray} from 'lodash';
import {guestAccess} from '@constants/staticData';
import {useAccessToken} from 'src/utils/hooks/useAccessToken';
import {useLoginPopup} from 'src/utils/hooks/useLoginPopup';
import {useLocalization} from 'src/utils/hooks/useLocalization';

export default function ItemList({
    data,
    billingDetail,
    deleteCartItem,
    openBottomSheetModal,
    onRefresh,
    refreshing,
}) {
    // localization start
    const {t} = useLocalization();
    const screenName = 'MyBag';

    const navigation = useNavigation();
    const {openPopup} = useLoginPopup();
    const bag_total = billingDetail?.bag_total;
    const product_discount = billingDetail?.product_discount;
    const delivery_charges = billingDetail?.delivery_charges;
    const coupon_discount = billingDetail?.coupon_discount;
    const grand_total = billingDetail?.grand_total;
    const for_free_delivery_add = billingDetail?.for_free_delivery_add;
    // /**
    //  *
    //  * @param {array} slectedAttributes
    //  * @param {array} colors
    //  * @param {array} sizes
    //  * @param {array} sleeves
    //  * @returns {object} function returns selected color,size and sleeve
    //  */
    // function getSelectedSizenColor(slectedAttributes, colors, sizes, sleeves) {
    //     let selectedSize = {},
    //         selectedColor = {},
    //         selectedSleeve = {};
    //     slectedAttributes?.forEach(attribute => {
    //         for (let color of colors) {
    //             if (String(color?.id) === String(attribute)) {
    //                 selectedColor = color;
    //                 break;
    //             }
    //         }

    //         for (let size of sizes) {
    //             if (String(size?.id) === String(attribute)) {
    //                 selectedSize = size;
    //                 break;
    //             }
    //         }
    //         for (let sleeve of sleeves) {
    //             if (String(sleeve?.id) === String(attribute)) {
    //                 selectedSleeve = sleeve;
    //                 break;
    //             }
    //         }
    //     });
    //     return {selectedSize, selectedColor, selectedSleeve};
    // }

    const renderItem = useCallback(
        ({item}) => {
            const image = isArray(item?.detail?.images)
                ? item?.detail?.images[0]
                : '';
            const product_name = item?.detail?.product_name;
            const product_quantity = item?.product_quantity || '';
            const sale_price = item?.detail?.sale_price || '';
            const product_id = item?.detail?.id || '';
            const loader = item?.loader || false;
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
            const selectedSleeve = isArray(
                item.detail.selected_attribute_values?.Sleeve,
            )
                ? item.detail.selected_attribute_values?.Sleeve[0]
                : {};
            const discount = item.detail?.discount || 0;
            const discountType = item.detail?.discount_type === 'percent' ? '%' : '';
            const discountedPrice = item.detail?.discounted_price || '';
            const category_id = item.detail?.category_id ?? '';
            // const isOutOfStock =
            //     item.detail?.OutOfStockFlagButton === '1' ||
            //     item?.detail?.isOutOfStockFlag === '1';
            // console.log({
            //     OutOfStockFlagButton: item.detail?.OutOfStockFlagButton,
            //     isOutOfStockFlag: item?.detail?.isOutOfStockFlag,
            // });
            // console.log();
            // const {selectedColor, selectedSize, selectedSleeve} =
            //     getSelectedSizenColor(
            //         item.detail.selected_attribute_ids,
            //         item.detail.attribute_values?.Color || [],
            //         item.detail.attribute_values?.Size || [],
            //         item.detail.attribute_values?.Sleeve || [],
            //     );
            return (
                <ItemCard
                    image={String(image)}
                    productName={product_name}
                    selectedColor={selectedColor}
                    selectedSize={selectedSize}
                    selectedSleeve={selectedSleeve}
                    productQuantity={product_quantity}
                    salePrice={String(sale_price)}
                    deleteCartItem={deleteCartItem}
                    product_id={product_id}
                    onSize={() => openBottomSheetModal({...item, type: 'colors'})}
                    onQuantity={() => openBottomSheetModal({...item, type: 'quantity'})}
                    loader={loader}
                    discount={String(discount)}
                    discountType={discountType}
                    discountedPrice={String(discountedPrice)}
                    showStrikethroughPrice={!!Number(discount)}
                    category_id={category_id}
                    // isOutOfStock={isOutOfStock}
                />
            );
        },
        [data],
    );

    const showEmptyComponent = data.length <= 0;
    const showDeliveryHeader =
    data?.length > 0 && billingDetail.delivery_charges <= 0;
    const onProceedToCheckout = () => {
        if (!guestAccess.canCheckout && !useAccessToken()) {
            openPopup();
            return;
        }
        navigation.navigate('Payment');
    };
    const showAddAmountText = billingDetail.delivery_charges > 0;
    return (
        <FlatList
            data={data}
            renderItem={renderItem}
            onRefresh={onRefresh}
            refreshing={refreshing}
            showsVerticalScrollIndicator={false}
            ListEmptyComponent={() => (
                <Empty image={NoItems} text2={t(`${screenName}.noItemsInBag`)} />
            )}
            contentContainerStyle={[styles.contentContainerStyle]}
            ListHeaderComponent={() => showDeliveryHeader && <OrderSummaryStrip />}
            ListFooterComponentStyle={[!showEmptyComponent && styles.listFooterStyle]}
            ListFooterComponent={() => {
                return (
                    !showEmptyComponent && (
                        <View style={styles.bottomWrapper}>
                            <ApplyCouponCard
                                bag_total={bag_total}
                                product_discount={product_discount}
                                delivery_charges={delivery_charges}
                            />
                            <BillingCard
                                bag_total={bag_total}
                                product_discount={product_discount}
                                coupon_discount={coupon_discount}
                                delivery_charges={delivery_charges}
                                grand_total={grand_total}
                                billingDetail={billingDetail}
                            />
                            <View style={styles.proceedBtn}>
                                <CustomButton
                                    btnWrapperStyle={styles.checkOutBtnWrapper}
                                    title={t(`${screenName}.checkout`)}
                                    onPress={onProceedToCheckout}
                                />
                                {showAddAmountText && (
                                    <Text style={styles.textWrapper}>
                                        <Text style={styles.freeDeliveryText}>
                                            {t(`${screenName}.add`)}
                                        </Text>
                                        <Text style={styles.currencyStyle}>
                                            {`${billingDetail?.user_choice_currency_symbol} `}
                                        </Text>
                                        <Text style={styles.freeDeliveryAmount}>
                                            {`${for_free_delivery_add} `}
                                        </Text>
                                        <Text style={styles.freeDeliveryText}>
                                            {t(`${screenName}.getFreeDelivery`)}
                                        </Text>
                                    </Text>
                                )}
                            </View>
                        </View>
                    )
                );
            }}
            ItemSeparatorComponent={() => <View style={styles.itemSeparator} />}
        />
    );
}
ItemList.propTypes = {
    data: PropTypes.array,
    billingDetail: PropTypes.object,
    deleteCartItem: PropTypes.func,
    openBottomSheetModal: PropTypes.func,
    onRefresh: PropTypes.func,
    refreshing: PropTypes.bool,
};
const styles = StyleSheet.create({
    checkOutBtnWrapper: {
        paddingHorizontal: size.CUSTOM_BUTTON_SIDE_SPACING,
        marginVertical: 0,
    },
    proceedBtn: {
        backgroundColor: colors.white,
        marginVertical: heightToDp(3),
    },
    contentContainerStyle: {
        flexGrow: 1,
    },
    listFooterStyle: {
        flexGrow: 1,
        marginTop: heightToDp(2),
    },
    itemSeparator: {
        marginVertical: spacing.MY_BAG_ITEM_V_SPACING,
        borderBottomWidth: 0.5,
        borderBottomColor: colors.platinum,
        marginHorizontal: spacing.SIDE_SPACING,
    },
    bottomWrapper: {
        flex: 1,
    },
    freeDeliveryText: {
        ...fonts.quicksandRegular12,
        color: colors.black,
        textAlign: 'center',
    },
    freeDeliveryAmount: {
        color: colors.green,
        ...fonts.quicksandMedium12,
    },
    currencyStyle: {
        fontSize: Math.round(widthToDp(3.2)),
        color: colors.green,
    },
    textWrapper: {
        textAlign: 'center',
        marginBottom: widthToDp(5),
        marginTop: heightToDp(2),
    },
});
