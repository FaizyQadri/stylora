import {StyleSheet, Text, TouchableOpacity, View} from 'react-native';
import React from 'react';
import fonts from '@constants/fonts';
import colors from '@constants/colors';
import {heightToDp, widthToDp} from '@constants/Responsive';
import PropTypes from 'prop-types';
import FastImage from 'react-native-fast-image';
import commonStyle from '@styles/commonStyle';
import HeartIcon from '@assets/svg/HeartIcon';
import {symbols} from '@constants/symbols';
import {useLocalization} from 'src/utils/hooks/useLocalization';

const ITEM_BORDER_RADIUS = Math.round(widthToDp(3));
const ProductCard = ({
    takeMeToProductDetail = () => null,
    productName = '',
    productImage = '',
    discountedPrice,
    wishlistFlagButton,
    // cartFlagButton,
    inUserWishListFlag,
    onWishlistButton,
    productId,
    salePrice,
    showStrikethroughPrice,
    discountType,
    discountPercentage,
    disabled = false,
}) => {
    // localization start
    const {t} = useLocalization();
    const common = 'Common';

    return (
        <TouchableOpacity
            style={styles.card}
            disabled={disabled}
            onPress={takeMeToProductDetail}>
            <View style={styles.button}>
                <View style={styles.imageWrapper}>
                    <FastImage
                        style={styles.image}
                        source={{uri: productImage}}
                        resizeMode={FastImage.resizeMode.cover}
                    />
                    {wishlistFlagButton && (
                        <TouchableOpacity
                            onPress={() => onWishlistButton(productId)}
                            style={[commonStyle.iconContainer]}>
                            <HeartIcon
                                width={'50%'}
                                height={'50%'}
                                color={
                                    inUserWishListFlag ? colors.red : t(`${common}.none`)
                                }
                                stroke={inUserWishListFlag ? colors.white : colors.black}
                            />
                        </TouchableOpacity>
                    )}
                </View>
                <Text style={styles.title} numberOfLines={2} ellipsizeMode="tail">
                    {productName}
                </Text>
                <Text
                    numberOfLines={1}
                    adjustsFontSizeToFit
                    allowFontScaling
                    style={styles.textWrapper}>
                    <Text style={styles.rupee}>{`${symbols.INDIAN_RUPEE} `}</Text>
                    <Text style={styles.discountedPriceStyle}>
                        {`${discountedPrice}`}
                    </Text>
                    <Text>{'  '}</Text>
                    <Text>
                        <View
                            style={[
                                styles.dashedPriceWrapper,
                                !showStrikethroughPrice && styles.hidePrice,
                            ]}>
                            <Text style={styles.rupee}>{`${symbols.INDIAN_RUPEE}`}</Text>
                            <Text> </Text>
                            <Text style={styles.dashedPriceText}>{`${salePrice}`}</Text>
                        </View>
                        <Text>{'  '}</Text>
                    </Text>
                    <Text>{'   '}</Text>
                    {!!showStrikethroughPrice && (
                        <Text style={styles.percentageText}>
                            {`${discountPercentage} ${discountType} ${t(
                                `${common}.off`,
                            )}`}
                        </Text>
                    )}
                </Text>
            </View>
        </TouchableOpacity>
    );
};
ProductCard.propTypes = {
    productName: PropTypes.string,
    productImage: PropTypes.string,
    discountedPrice: PropTypes.any,
    takeMeToProductDetail: PropTypes.func,
    wishlistFlagButton: PropTypes.bool,
    cartFlagButton: PropTypes.bool,
    inUserWishListFlag: PropTypes.bool,
    productId: PropTypes.string,
    onWishlistButton: PropTypes.func,
    salePrice: PropTypes.string,
    showStrikethroughPrice: PropTypes.bool,
    discountType: PropTypes.string,
    discountPercentage: PropTypes.string,
    disabled: PropTypes.bool,
};
export default ProductCard;

const styles = StyleSheet.create({
    card: {
        flex: 0.47,
    },
    button: {
        width: '100%',
    },
    imageWrapper: {
        width: '100%',
        aspectRatio: 1,
    },
    image: {
        width: '100%',
        height: '100%',
        borderRadius: ITEM_BORDER_RADIUS,
    },
    title: {
        ...fonts.quicksandRegular14,
        color: colors.black,
        marginTop: heightToDp(2),
    },
    textWrapper: {
        marginVertical: heightToDp(1),
    },
    discountedPriceStyle: {
        ...fonts.quicksandMedium14,
        color: colors.black,
    },
    dashedPriceWrapper: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    rupee: {
        color: colors.black,
        fontSize: Math.round(widthToDp(2.5)),
    },
    percentageText: {
        ...fonts.quicksandMedium12,
        color: colors.green,
    },
    dashedPriceText: {
        ...fonts.quicksandMedium10,
        color: colors.grey,
        textDecorationLine: 'line-through',
    },
    hidePrice: {
        opacity: 0,
    },
});
