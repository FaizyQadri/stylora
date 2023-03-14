import {StyleSheet, Text, View} from 'react-native';
import React from 'react';
import size from '@constants/size';
import spacing from '@constants/spacing';
import fonts from '@constants/fonts';
import colors from '@constants/colors';
import {heightToDp, widthToDp} from '@constants/Responsive';
import PropTypes from 'prop-types';
import FastImage from 'react-native-fast-image';
import {symbols} from '@constants/symbols';
import {useLocalization} from 'src/utils/hooks/useLocalization';

const IMG_SIZE = widthToDp(25);

export default function OrderCard({
    image,
    product_name,
    selectedColor,
    selectedSize,
    product_quantity,
    sale_price,
    discounted_price,
    discount_type,
    discount,
    showStrikethroughPrice,
}) {
    // localization start
    const {t} = useLocalization();
    const common = 'Common';

    const colorStyle = selectedColor.values
        ? {backgroundColor: selectedColor.values}
        : 'NA';
    return (
        <View style={styles.wrapper}>
            <FastImage
                style={styles.productImage}
                source={{uri: image}}
                resizeMode="cover"
            />
            <View style={styles.itemDetailWrapper}>
                <Text numberOfLines={2} style={styles.itemName}>
                    {product_name}
                </Text>

                <Text
                    numberOfLines={1}
                    adjustsFontSizeToFit
                    allowFontScaling
                    style={styles.textWrapper}>
                    <Text style={styles.rupee1}>{`${symbols.INDIAN_RUPEE} `}</Text>
                    <Text style={styles.discountedPriceStyle}>
                        {`${discounted_price}`}
                    </Text>
                    <Text>{'   '}</Text>
                    {showStrikethroughPrice && (
                        <Text>
                            <View style={styles.dashedPriceWrapper}>
                                <Text style={styles.rupee2}>{`${symbols.INDIAN_RUPEE} `}</Text>
                                <Text style={styles.dashedPriceText}>{`${sale_price}`}</Text>
                            </View>
                            <Text>{'  '}</Text>
                        </Text>
                    )}
                    <Text>{'   '}</Text>
                    {!!discount && (
                        <Text style={styles.percentageText}>
                            {`${discount} ${discount_type} ${t(`${common}.off`)}`}
                        </Text>
                    )}
                </Text>
                <View style={styles.colorWrapper}>
                    <Text style={styles.textColor}>{t(`${common}.color`)}</Text>
                    <View style={[styles.color, colorStyle]} />
                </View>
                <View style={styles.sizeNqtyWrapper}>
                    <View style={styles.sizeWrapper}>
                        <Text style={styles.sizeLabel}>
                            {`${t(`${common}.size`)} ${selectedSize.values || ''}`}
                        </Text>
                    </View>
                    <View style={styles.qtyWrapper}>
                        <Text style={styles.sizeLabel}>
                            {`${t(`${common}.qty`)} ${product_quantity || ''}`}
                        </Text>
                    </View>
                </View>
            </View>
        </View>
    );
}

OrderCard.propTypes = {
    image: PropTypes.string,
    product_name: PropTypes.string,
    selectedColor: PropTypes.object,
    selectedSize: PropTypes.object,
    product_quantity: PropTypes.string,
    sale_price: PropTypes.string,
    loader: PropTypes.bool,
    discount_type: PropTypes.string,
    discount: PropTypes.string,
    discounted_price: PropTypes.string,
    showStrikethroughPrice: PropTypes.bool,
};

const styles = StyleSheet.create({
    wrapper: {
        marginHorizontal: spacing.SIDE_SPACING,
        flexDirection: 'row',
        alignItems: 'center',
        paddingVertical: spacing.HOME_CATEGORY_V,
        borderBottomColor: colors.platinum,
        borderBottomWidth: 0.9,
    },
    productImage: {
        borderRadius: size.PRODUCT_IMAGE_BORDER_RADIUS,
        width: IMG_SIZE,
        aspectRatio: 0.8,
        overflow: 'hidden',
    },
    itemDetailWrapper: {
        alignItems: 'flex-start',
        marginHorizontal: widthToDp(4),
        flex: 1,
    },
    itemName: {
        ...fonts.quicksandMedium14,
        color: colors.black,
        includeFontPadding: false,
        textAlignVertical: 'center',
        width: widthToDp(40),
    },
    price: {
        color: colors.black,
        ...fonts.quicksandBold12,
        includeFontPadding: false,
        marginBottom: heightToDp(1),
        textAlignVertical: 'center',
    },
    cutPriceWrapper: {
        transform: [{translateY: -1}],
        opacity: 0.6,
        paddingLeft: widthToDp(1),
    },
    cutPrice: {
        ...fonts.quicksandRegular9,
        includeFontPadding: false,
        color: colors.black,
        textDecorationLine: 'line-through',
    },
    percentageOffText: {
        ...fonts.quicksandBold12,
        color: colors.green,
        includeFontPadding: false,
        marginLeft: widthToDp(3),
        textAlignVertical: 'center',
    },
    colorWrapper: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        marginBottom: heightToDp(1),
    },
    textColor: {
        color: colors.black,
        ...fonts.quicksandMedium14,
        includeFontPadding: false,
    },
    color: {
        width: widthToDp(4),
        height: widthToDp(4),
        borderRadius: widthToDp(4),
        alignSelf: 'center',
        marginLeft: widthToDp(2.5),
        opacity: 0.8,
        borderWidth: 0.2,
        justifyContent: 'center',
    },
    sizeNqtyWrapper: {
        flexDirection: 'row',
        justifyContent: 'center',
        alignItems: 'center',
    },
    sizeWrapper: {
        backgroundColor: colors.white,
        width: widthToDp(15),
        height: heightToDp(3.5),
        flexDirection: 'row',
        justifyContent: 'flex-start',
        alignItems: 'center',
    },
    qtyWrapper: {
        backgroundColor: colors.white,
        width: widthToDp(15),
        height: heightToDp(3.5),
        flexDirection: 'row',
        justifyContent: 'flex-start',
        alignItems: 'center',
        marginLeft: widthToDp(4),
    },

    sizeLabel: {
        color: colors.black,
        ...fonts.quicksandRegular12,
        includeFontPadding: false,
        textAlign: 'center',
    },

    deleteBox: {
        alignSelf: 'flex-end',
        padding: widthToDp(1),
    },

    textWrapper: {
        marginVertical: heightToDp(1),
    },
    discountedPriceStyle: {
    // ...fonts.quicksandMedium14,
        ...fonts.quicksandBold14,
        color: colors.black,
        marginBottom: heightToDp(1),
    },
    dashedPriceWrapper: {
        transform: [{translateY: -2}],
        flexDirection: 'row',
    },
    rupee1: {
        color: colors.black,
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
    rupee2: {
        fontSize: Math.round(widthToDp(2.5)),
        color: colors.black,
    },
});
