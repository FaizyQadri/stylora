import { StyleSheet, Text, View } from 'react-native';
import React from 'react';
import size from '@constants/size';
import fonts from '@constants/fonts';
import colors from '@constants/colors';
import { heightToDp, widthToDp } from '@constants/Responsive';
import PropTypes from 'prop-types';
import FastImage from 'react-native-fast-image';
import spacing from '@constants/spacing';
import { useLocalization } from 'src/utils/hooks/useLocalization';

const IMG_SIZE = widthToDp(24);
export default function BagItemCard({
    image,
    product_name,
    product_quantity,
    price,
    selectedColor,
    selectedSize,
    showSelectedColor,
    showSelectedSize,
    currency_symbol,
}) {
    // localization start
    const { t } = useLocalization();
    const common = 'Common';

    const productColor = selectedColor?.values
        ? { backgroundColor: selectedColor.values }
        : { backgroundColor: undefined };

    return (
        <View style={styles.wrapper}>
            <FastImage
                style={styles.productImage}
                source={{ uri: image }}
                resizeMode={FastImage.resizeMode.cover}
            />
            <View style={styles.itemDetailWrapper}>
                <Text numberOfLines={2} style={styles.itemName}>
                    {product_name}
                </Text>
                <Text style={styles.priceWrapper}>
                    <Text style={styles.currency}>{`${currency_symbol} `}</Text>
                    <Text style={styles.price}>{`${price}`}</Text>
                </Text>
                {showSelectedColor && (
                    <View style={[styles.colorWrapper, styles.specificCond]}>
                        <Text style={styles.textColor}>{t(`${common}.color`)}</Text>
                        <View style={[styles.color, productColor]} />
                    </View>
                )}
                <View style={styles.itemWrapper}>
                    {showSelectedSize && (
                        <View style={styles.sizeDropDown}>
                            <Text numberOfLines={1} style={styles.sizeLabel}>
                                {`${t(`${common}.size`)} ${selectedSize?.values || ''}`}
                            </Text>
                        </View>
                    )}
                    <View style={styles.qtyDropDown}>
                        <Text style={styles.sizeLabel}>
                            {`${t(`${common}.qty`)} ${product_quantity || ''}`}
                        </Text>
                    </View>
                </View>
            </View>
        </View>
    );
}

BagItemCard.propTypes = {
    orderDetails: PropTypes.array,
    image: PropTypes.string,
    product_name: PropTypes.string,
    product_quantity: PropTypes.string,
    price: PropTypes.string,
    selectedColor: PropTypes.object,
    selectedSize: PropTypes.object,
    showSelectedColor: PropTypes.bool,
    showSelectedSize: PropTypes.bool,
    currency_symbol: PropTypes.string,
};

const styles = StyleSheet.create({
    wrapper: {
        marginHorizontal: spacing.SIDE_SPACING,
        flexDirection: 'row',
        alignItems: 'center',
        paddingVertical: spacing.HOME_CATEGORY_V,
    },
    productImage: {
        borderRadius: size.PRODUCT_IMAGE_BORDER_RADIUS,
        width: IMG_SIZE,
        aspectRatio: 0.9,
    },
    itemDetailWrapper: {
        alignItems: 'flex-start',
        marginHorizontal: widthToDp(4),
        flex: 1,
    },
    itemName: {
        ...fonts.quicksandRegular14,
        color: colors.black,
        marginBottom: heightToDp(1),
        width: widthToDp(40),
    },
    colorWrapper: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        alignContent: 'center',
    },
    textColor: {
        color: colors.black,
        ...fonts.quicksandMedium14,
    },
    color: {
        width: widthToDp(4),
        height: widthToDp(4),
        borderRadius: widthToDp(4)/2,
        marginLeft: widthToDp(2.5),
        opacity: 0.8,
    },
    priceWrapper: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    itemWrapper: {
        flexDirection: 'row',
    },
    sizeDropDown: {
        width: widthToDp(15),
        height: heightToDp(3.5),
        flexDirection: 'row',
        justifyContent: 'flex-start',
        alignItems: 'center',
    },
    sizeLabel: {
        color: colors.black,
        ...fonts.quicksandRegular12,
    },
    qtyDropDown: {
        width: widthToDp(15),
        height: heightToDp(3.5),
        flexDirection: 'row',
        justifyContent: 'flex-start',
        alignItems: 'center',
    },    
    price: {
        color: colors.black,
        ...fonts.quicksandMedium14,
    },
    currency: {
        color: colors.black,
        ...fonts.quicksandMedium14
    },
    specificCond: {
        marginTop: heightToDp(1)
    }
});
