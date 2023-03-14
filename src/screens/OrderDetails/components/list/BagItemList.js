import { FlatList } from 'react-native';
import React, { useCallback } from 'react';
import PropTypes from 'prop-types';
import BagItemCard from '../card/BagItemCard';
import { isArray } from 'lodash';
import BillingCard from '../card/BillingCard';

export default function BagItemList({ itemData, userChoice }) {
    const currency_symbol = userChoice?.currency_symbol ?? '';
    const bag_total = itemData[0]?.sub_total ?? '';
    const product_discount_amount = itemData[0]?.product_discount_amount ?? '';
    const coupon_discount = itemData[0]?.coupon_discount_amount ?? '';
    const delivery_charge = itemData[0]?.freight_amount ?? '';
    const grand_total = itemData[0]?.grand_total ?? '';

    const renderItem = useCallback(({ item }) => {
        const product_id = item?.product_details?.product_id;
        const image = item?.product_details?.images;
        const product_name = item?.product_details?.product_name;
        const product_quantity = item?.product_details?.product_quantity || '';
        const price = item?.product_details?.price || '';
        const selectedColor = isArray(item?.attribute_details)
            ? item?.attribute_details[0]
            : {};
        const selectedSize = isArray(item?.attribute_details)
            ? item?.attribute_details[1]
            : {};
        return (
            <BagItemCard
                image={image}
                product_id={product_id}
                product_name={product_name}
                product_quantity={product_quantity}
                price={String(price)}
                selectedColor={selectedColor}
                selectedSize={selectedSize}
                showSelectedColor={selectedColor !== undefined}
                showSelectedSize={selectedSize !== undefined}
                currency_symbol={currency_symbol}
            />
        );
    }, [itemData]);
    return (
        <FlatList
            data={itemData[0]?.order_details ?? []}
            renderItem={renderItem}
            showsVerticalScrollIndicator={false}
            keyExtractor={(_, i) => i.toString()}
            ListFooterComponent={() => (
                <BillingCard
                    currency_symbol={currency_symbol}
                    bag_total={bag_total}
                    product_discount_amount={product_discount_amount}
                    coupon_discount={coupon_discount}
                    delivery_charge={delivery_charge}
                    grand_total={grand_total}
                />
            )}
        />
    );
}

BagItemList.propTypes = {
    itemData: PropTypes.any,
    userChoice: PropTypes.any,
};
