import { FlatList, StyleSheet, View } from 'react-native';
import React, { useCallback } from 'react';
import Orders from '../card/Orders';
import spacing from '@constants/spacing';
import PropTypes from 'prop-types';
import Loader from '@components/Animation/Loader';
import staticimages from '@constants/staticimages';
import commonStyle from '@styles/commonStyle';
import { heightToDp } from '@constants/Responsive';
import Empty from '@components/Empty/Empty';
import WishlistEmpty from '@assets/svg/WishlistEmpty';
import { useLocalization } from 'src/utils/hooks/useLocalization';

export default function OrderList({
    orderList,
    onEndReached,
    finished,
    onRefresh,
    refreshing,
}) {
    // localization start
    const { t } = useLocalization();
    const screenName = 'MyOrders';

    const showEmptyComponent = orderList?.length < 1;
    const renderItem = useCallback(
        ({ item }) => {
            return (
                <Orders
                    data={item?.order_details}
                    orderId={item?.order_id}
                    createdAt={item?.created_at}
                    order_delivery_status={item?.order_delivery_status}
                />
            );
        },
        [orderList],
    );

    return (
        <FlatList
            contentContainerStyle={[
                styles.wrapper,
                showEmptyComponent && styles.specificStyles,
            ]}
            data={orderList}
            renderItem={renderItem}
            refreshing={refreshing}
            onRefresh={onRefresh}
            onEndReached={onEndReached}
            bounces={false}
            scrollEventThrottle={16}
            onEndReachedThreshold={0.5}
            showsVerticalScrollIndicator={false}
            ListEmptyComponent={
                <View style={styles.emptyData}>
                    <Empty
                        image={WishlistEmpty}
                        text1={t(`${screenName}.noOrderFound`)}
                    />
                </View>
            }
            keyExtractor={(_, i) => i.toString()}
            ListFooterComponent={() =>
                !finished && (
                    <Loader
                        lottieSource={staticimages.loader1}
                        containerStyle={commonStyle.listFooterLoaderContainer}
                        animatedLoaderStyle={commonStyle.listFooterLoader}
                    />
                )
            }
        />
    );
}

OrderList.propTypes = {
    orderList: PropTypes.any,
    onEndReached: PropTypes.func,
    finished: PropTypes.bool,
    onRefresh: PropTypes.func,
    refreshing: PropTypes.bool,
};

const styles = StyleSheet.create({
    wrapper: {
        paddingHorizontal: spacing.SIDE_SPACING,
        paddingBottom: heightToDp(7),
    },
    emptyData: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
    },
    specificStyles: {
        flexGrow: 1,
    },
});
