import ProductsCard from '@components/Card/ProductsCard';
import {heightToDp} from '@constants/Responsive';
import React, {memo, useCallback} from 'react';
import {View, StyleSheet, FlatList} from 'react-native';
import PropTypes from 'prop-types';
import spacing from '@constants/spacing';
import Loader from '@components/Animation/Loader';
import staticimages from '@constants/staticimages';
import commonStyle from '@styles/commonStyle';
import {useNavigation} from '@react-navigation/native';
import Empty from '@components/Empty/Empty';

const ProductsList = ({
    contentContainerStyle = {},
    data = [],
    onEndReached = () => null,
    finished = true,
    listType = '',
    onWishlistButton = () => null,
    EmptyIcon = () => null,
    text1 = '',
    text2 = '',
    onRefresh = () => null,
    refreshing = false,
    showWishlistButton = true,
    disabled = false,
}) => {
    const listTypeConfig = {
        products: {
            EmptyIcon: EmptyIcon || null,
            text1: text1 || '',
            text2: text2 || '',
            getProductInfo: item => ({
                productId: item.id,
                productImage: Array.isArray(item?.images)
                    ? item?.images[0]
                    : '',
                productName: item.product_name,
                wishlistFlagButton: item.wishlistFlagButton === '1',
                cartFlagButton: item.cartFlagButton === '1',
                inUserWishListFlag: item.inUserWishListFlag === '1',
                inCartFlag: item.inCartFlag === '1',
                salePrice: item.sale_price,
                discountType: item?.discount_type === 'percent' ? '%' : '',
                discountedPrice: item.discounted_price,
                discountPercentage: item?.discount || 0,
                category_id: item?.category_id,
            }),
            navigateTo: 'ProductDetail',
        },
    };
    const showEmptyComponent = data?.length < 1;
    const showFooter = !finished && !showEmptyComponent;

    const navigation = useNavigation();
    const takeMeToProductDetail = product => {
        const {productId, productName, category_id} =
            listTypeConfig[listType]?.getProductInfo(product);
        navigation.navigate(listTypeConfig[listType].navigateTo, {
            productId,
            heading: productName,
            category_id,
        });
    };
    function getProductDetail(product) {
        const {
            discountedPrice,
            productImage,
            productName,
            wishlistFlagButton = false,
            cartFlagButton = false,
            inUserWishListFlag = false,
            inCartFlag = false,
            productId,
            salePrice,
            discountType,
            discountPercentage,
            category_id,
        } = listTypeConfig[listType]?.getProductInfo(product);

        return {
            discountedPrice,
            productImage,
            productName,
            wishlistFlagButton,
            cartFlagButton,
            inUserWishListFlag,
            inCartFlag,
            productId,
            salePrice,
            discountType,
            discountPercentage,
            category_id,
        };
    }

    const renderItem = useCallback(
        ({item}) => {
            const {
                discountedPrice,
                productImage,
                productName,
                wishlistFlagButton,
                cartFlagButton,
                inUserWishListFlag,
                inCartFlag,
                productId,
                salePrice,
                discountType,
                discountPercentage,
            } = getProductDetail(item);
            return (
                <ProductsCard
                    takeMeToProductDetail={() => takeMeToProductDetail(item)}
                    discountedPrice={String(discountedPrice)}
                    productImage={productImage}
                    productName={productName}
                    wishlistFlagButton={
                        showWishlistButton ?? wishlistFlagButton
                    }
                    cartFlagButton={cartFlagButton}
                    inUserWishListFlag={inUserWishListFlag}
                    inCartFlag={inCartFlag}
                    onWishlistButton={onWishlistButton}
                    productId={productId}
                    salePrice={String(salePrice)}
                    showStrikethroughPrice={!!Number(discountPercentage)}
                    discountType={discountType}
                    discountPercentage={String(discountPercentage)}
                    disabled={disabled}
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
            columnWrapperStyle={styles.columnWrapperStyle}
            onRefresh={onRefresh}
            showsVerticalScrollIndicator={false}
            refreshing={refreshing}
            ListEmptyComponent={
                showEmptyComponent ? (
                    <Empty
                        image={listTypeConfig[listType]?.EmptyIcon}
                        text1={listTypeConfig[listType]?.text1}
                        text2={listTypeConfig[listType]?.text2}
                    />
                ) : null
            }
            ItemSeparatorComponent={() => <View style={styles.itemSeparator} />}
            contentContainerStyle={[
                styles.contentContainerStyle,
                contentContainerStyle,
                showEmptyComponent && {flexGrow: 1},
            ]}
            ListFooterComponent={
                showFooter && (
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
ProductsList.propTypes = {
    animation: PropTypes.string,
    contentContainerStyle: PropTypes.object,
    data: PropTypes.array,
    onEndReached: PropTypes.func,
    finished: PropTypes.bool,
    listType: PropTypes.string,
    onWishlistButton: PropTypes.func,
    EmptyIcon: PropTypes.func,
    text1: PropTypes.string,
    text2: PropTypes.string,
    onRefresh: PropTypes.func,
    refreshing: PropTypes.bool,
    showWishlistButton: PropTypes.bool,
    disabled: PropTypes.bool,
};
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

export default memo(ProductsList);
