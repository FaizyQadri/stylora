import size from '@constants/size';
import spacing from '@constants/spacing';
import React, {useCallback, memo} from 'react';
import {View, FlatList, StyleSheet} from 'react-native';
import ProductsCard from '../card/ProductsCard';
import SectionHeader from '../SectionHeader';
import PropTypes from 'prop-types';
import {useNavigation} from '@react-navigation/native';
import {isArray} from 'lodash';
import colors from '@constants/colors';

const ProductsList = ({
    data,
    title,
    short_description,
    collections_id,
    total_product_records,
}) => {
    const navigation = useNavigation();
    const onProductDetail = product => {
        navigation.navigate('ProductDetail', {
            productId: product.id,
            heading: product.product_name,
            category_id: product.category_id,
        });
    };

    const renderItem = useCallback(
        ({item: product}) => {
            const image = isArray(product?.images) ? product?.images[0] : '';

            return (
                <ProductsCard
                    image={image}
                    cancelledPrice={String(product?.discounted_price)}
                    salePrice={String(product?.sale_price)}
                    product_name={product?.product_name}
                    onProductDetail={() => onProductDetail(product)}
                    wishlistFlagButton={product?.wishlistFlagButton === '1'}
                    inUserWishListFlag={product?.inUserWishListFlag === '1'}
                    inCartFlag={product?.inCartFlag === '1'}
                    cartFlagButton={product?.cartFlagButton === '1'}
                    showStrikethroughPrice={!!Number(product?.discount)}
                />
            );
        },
        [data],
    );
    const onSeeAll = () =>
        navigation.navigate('Products', {
            addFormData: {collections_id},
            heading: title,
        });
    return (
        <View style={styles.containerBox}>
            <SectionHeader
                title={title}
                subtitle={short_description}
                onPress={onSeeAll}
                showSeeAllButton={
                    total_product_records > 5 && collections_id !== 'recent'
                }
            />
            <FlatList
                data={data}
                renderItem={renderItem}
                contentContainerStyle={styles.contentContainerStyle}
                horizontal
                showsHorizontalScrollIndicator={false}
                ItemSeparatorComponent={() => (
                    <View style={styles.itemSeparator} />
                )}
                snapToInterval={
                    spacing.HOME_SECTION_H + size.HOME_PRODUCT_CARD_ITEM_WIDTH
                }
                showsVerticalScrollIndicator={false}
            />
        </View>
    );
};
ProductsList.propTypes = {
    title: PropTypes.string,
    short_description: PropTypes.string,
    collections_id: PropTypes.string,
};
const styles = StyleSheet.create({
    contentContainerStyle: {
        paddingHorizontal: spacing.SIDE_SPACING,
    },
    itemSeparator: {
        marginRight: spacing.HOME_SECTION_H,
    },
    containerBox: {
        marginVertical: spacing.SECTION_HEADER_V,
        backgroundColor: colors.lotion,
        paddingVertical: spacing.SECTION_HEADER_V,
    },
});

ProductsList.propTypes = {
    data: PropTypes.array,
    total_product_records: PropTypes.number,
};

export default memo(ProductsList);
