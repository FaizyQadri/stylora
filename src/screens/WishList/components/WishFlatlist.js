import {FlatList, StyleSheet, View} from 'react-native';
import React, {useCallback} from 'react';
import PropTypes from 'prop-types';
import WishlistCard from './WishlistCard';
import Loader from '@components/Animation/Loader';
import staticimages from '@constants/staticimages';
import commonStyle from '@styles/commonStyle';
import spacing from '@constants/spacing';
import {heightToDp} from '@constants/Responsive';
import Empty from '@components/Empty/Empty';
import WishlistEmpty from '@assets/svg/WishlistEmpty';
import {isArray} from 'lodash';
import {useLocalization} from 'src/utils/hooks/useLocalization';

const WishFlatlist = ({
    data,
    onEndReached,
    finished,
    onBagButton,
    onRefresh,
    refreshing,
}) => {
    // localization start
    const {t} = useLocalization();
    const screenName = 'WishList';

    const showEmptyComponent = data?.length < 1;
    const showFooterLoader = !showEmptyComponent && !finished;
    const getProductInfo = item => ({
        productImage: isArray(item?.detail?.images) ? item?.detail?.images[0] : '',
        productInCart: item?.detail.inCartFlag === '1',
        productName: item?.detail.product_name,
        productActualPrice: item?.detail.sale_price,
        productDiscountedPrice: item?.detail.discounted_price,
        wishlistFlagButton: item.detail.wishlistFlagButton === '1',
        cartFlagButton: item.detail.cartFlagButton === '1',
        productId: item.product_id,
        discountPercentage: item?.detail?.discount || '',
        discountType: item?.detail?.discount_type === 'percent' ? '%' : '',
        OutOfStockFlagButton: item?.detail?.OutOfStockFlagButton === '1',
        isOutOfStockFlag: item?.detail?.isOutOfStockFlag === '1',
        category_id: item?.detail?.category_id,
    });
    const renderItem = useCallback(
        ({item}) => {
            const {
                productName,
                productActualPrice,
                productDiscountedPrice,
                productImage,
                productInCart,
                wishlistFlagButton,
                cartFlagButton,
                productId,
                discountPercentage,
                discountType,
                OutOfStockFlagButton,
                isOutOfStockFlag,
                category_id,
            } = getProductInfo(item);
            return (
                <WishlistCard
                    productName={productName}
                    productActualPrice={productActualPrice}
                    productDiscountedPrice={productDiscountedPrice}
                    productImage={productImage}
                    productInCart={productInCart}
                    wishlistFlagButton={wishlistFlagButton}
                    cartFlagButton={cartFlagButton}
                    onBagButton={() => onBagButton(item)}
                    productId={productId}
                    discountPercentage={Number(discountPercentage)}
                    discountType={discountType}
                    showStrikethroughPrice={!!Number(discountPercentage)}
                    OutOfStockFlagButton={OutOfStockFlagButton}
                    isOutOfStockFlag={isOutOfStockFlag}
                    category_id={category_id}
                />
            );
        },
        [data],
    );
    return (
        <FlatList
            data={data}
            renderItem={renderItem}
            numColumns={2}
            onEndReached={onEndReached}
            onEndReachedThreshold={0.5}
            refreshing={refreshing}
            onRefresh={onRefresh}
            showsVerticalScrollIndicator={false}
            columnWrapperStyle={styles.columnWrapperStyle}
            ListEmptyComponent={
                showEmptyComponent ? (
                    <Empty
                        image={WishlistEmpty}
                        text1={t(`${screenName}.emptyWishListText.text1`)}
                        text2={t(`${screenName}.emptyWishListText.text2`)}
                    />
                ) : null
            }
            ItemSeparatorComponent={() => <View style={styles.itemSeparator} />}
            contentContainerStyle={[
                styles.contentContainerStyle,
                showEmptyComponent && {flexGrow: 1, paddingVertical: 0},
            ]}
            ListFooterComponent={() =>
                showFooterLoader && (
                    <Loader
                        lottieSource={staticimages.loader1}
                        containerStyle={commonStyle.listFooterLoaderContainer}
                        animatedLoaderStyle={commonStyle.listFooterLoader}
                    />
                )
            }
        />
    );
};
WishFlatlist.propTypes = {
    data: PropTypes.array,
    onEndReached: PropTypes.func,
    finished: PropTypes.bool,
    onBagButton: PropTypes.func,
    onRefresh: PropTypes.func,
    refreshing: PropTypes.bool,
};
export default WishFlatlist;

const styles = StyleSheet.create({
    columnWrapperStyle: {
        justifyContent: 'space-between',
    },
    contentContainerStyle: {
        paddingVertical: Math.round(heightToDp(2)),
        paddingHorizontal: spacing.SIDE_SPACING,
    },
    itemSeparator: {
        marginBottom: Math.round(heightToDp(4)),
    },
});
