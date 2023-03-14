import colors from '@constants/colors';
import fonts from '@constants/fonts';
import {heightToDp} from '@constants/Responsive';
import size from '@constants/size';

import React, {memo} from 'react';
import {StyleSheet, Text, View, TouchableOpacity} from 'react-native';
import FastImage from 'react-native-fast-image';
import PropTypes from 'prop-types';
import BagIcon from '@assets/svg/BagIcon';
import HeartIcon from '@assets/svg/HeartIcon';
import {symbols} from '@constants/symbols';

const ICON_CONTAINER_SIZE = size.HOME_ICON_WRAPPER;

const ProductsCard = ({
    image,
    cancelledPrice,
    salePrice,
    product_name,
    onProductDetail,
    wishlistFlagButton,
    inUserWishListFlag,
    inCartFlag,
    cartFlagButton,
    showStrikethroughPrice
}) => {
    return (
        <TouchableOpacity style={[styles.container]} onPress={onProductDetail}>
            <View style={styles.imageWrapper}>
                <FastImage
                    style={styles.image}
                    source={{uri: image}}
                    resizeMode={'cover'}
                />
                <View style={styles.iconWrapper}>
                    {cartFlagButton && (
                        <View style={styles.circle}>
                            <BagIcon
                                color={inCartFlag ? colors.black : undefined}
                                width={'40%'}
                                height={'40%'}
                            />
                        </View>
                    )}
                    {wishlistFlagButton && (
                        <View style={styles.circle}>
                            <HeartIcon
                                width={'40%'}
                                height={'50%'}
                                color={inUserWishListFlag ? colors.red : 'none'}
                                stroke={
                                    inUserWishListFlag
                                        ? colors.white
                                        : colors.black
                                }
                            />
                        </View>
                    )}
                </View>
            </View>
            <Text style={styles.name} numberOfLines={2} ellipsizeMode={'tail'}>
                {product_name}
            </Text>
            <View style={styles.wrapper}>
                <Text
                    style={styles.price}
                    numberOfLines={1}
                    adjustsFontSizeToFit
                    allowFontScaling>
                    <Text style={styles.symbol}>
                        {`${symbols.INDIAN_RUPEE} `}
                    </Text>
                    <Text style={styles.priceText}>{`${salePrice}`}</Text>
                </Text>
                {showStrikethroughPrice && (
                    <Text
                        style={styles.cutPrice}
                        numberOfLines={1}
                        adjustsFontSizeToFit
                        allowFontScaling>
                        <Text style={styles.symbol}>
                            {`${symbols.INDIAN_RUPEE} `}
                        </Text>
                        <Text style={styles.cutPriceText}>
                            {`${cancelledPrice}`}
                        </Text>
                    </Text>
                )}
            </View>
        </TouchableOpacity>
    );
};
ProductsCard.propTypes = {
    image: PropTypes.string,
    cancelledPrice: PropTypes.string,
    salePrice: PropTypes.string,
    product_name: PropTypes.string,
    onProductDetail: PropTypes.func,
    wishlistFlagButton: PropTypes.bool,
    inUserWishListFlag: PropTypes.bool,
    inCartFlag: PropTypes.bool,
    cartFlagButton: PropTypes.bool,
    showStrikethroughPrice: PropTypes.bool,
};
export default memo(ProductsCard);

const styles = StyleSheet.create({
    container: {
        width: size.HOME_PRODUCT_CARD_ITEM_WIDTH,
    },
    imageWrapper: {
        width: '100%',
        height: heightToDp(17),
        overflow: 'hidden',
    },
    image: {
        width: '100%',
        height: '100%',
        borderRadius: size.PRODUCT_CARD_BORDER_RADIUS,
    },
    name: {
        ...fonts.quicksandRegular12,
        color: colors.black,
        marginTop: heightToDp(0.8),
    },

    wrapper: {
        flexDirection: 'row',
        marginTop: heightToDp(0.8),
        flexWrap: 'wrap',
    },
    price: {
        flex: 1,
    },
    cutPrice: {
        transform: [{scale: 0.7}],
        alignSelf: 'flex-start',
        flex: 1,
    },
    circle: {
        width: ICON_CONTAINER_SIZE,
        height: ICON_CONTAINER_SIZE,
        borderRadius: ICON_CONTAINER_SIZE / 2,
        backgroundColor: colors.white,
        alignSelf: 'flex-end',
        justifyContent: 'center',
        alignItems: 'center',
        overflow: 'hidden',
        shadowColor: '#000',
        shadowOffset: {
            width: 0,
            height: 2,
        },
        shadowOpacity: 0.25,
        shadowRadius: 3.84,
        elevation: 5,
        marginVertical: 3,
    },
    iconWrapper: {
        right: '5%',
        bottom: '5%',
        position: 'absolute',
    },
    symbol: {
        color: colors.black,
    },
    priceText: {
        ...fonts.quicksandMedium12,
        color: colors.black,
    },
    cutPriceText: {
        ...fonts.quicksandMedium12,
        color: colors.grey,
        textDecorationLine: 'line-through',
    },
});
