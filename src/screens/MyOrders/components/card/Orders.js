import {StyleSheet, View, FlatList} from 'react-native';
import React, {useCallback} from 'react';
import ProductDetails from '../card/ProductDetails';
import OrderDetails from '../card/OrderDetails';
import colors from '@constants/colors';
import {heightToDp, widthToDp} from '@constants/Responsive';
import PropTypes from 'prop-types';

export default function Orders({
    data,
    orderId,
    createdAt,
    order_delivery_status,
}) {
    const renderItem = useCallback(
        ({item}) => {
            return (
                <ProductDetails
                    order_id={item.order_id}
                    orderStatus={order_delivery_status}
                    productName={item?.product_details?.product_name}
                    productImage={item?.product_details?.images}
                />
            );
        },
        [data],
    );
    return (
        <View style={styles.wrapper}>
            <FlatList
                data={data}
                renderItem={renderItem}
                showsVerticalScrollIndicator={false}
                ListHeaderComponent={() => (
                    <OrderDetails orderId={orderId} orderCreateTime={createdAt} />
                )}
                keyExtractor={(_, i) => i.toString()}
            />
            <View style={styles.bottomLine} />
        </View>
    );
}

Orders.propTypes = {
    data: PropTypes.array,
    orderId: PropTypes.string,
    createdAt: PropTypes.string,
    order_delivery_status: PropTypes.string,
};

const styles = StyleSheet.create({
    wrapper: {
        paddingBottom: widthToDp(5),
    },
    bottomLine: {
        position: 'absolute',
        width: '100%',
        height: heightToDp(0.2),
        backgroundColor: colors.platinum,
        bottom: 0,
        opacity: 0.5,
    },
});
