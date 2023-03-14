import {StyleSheet, Text, View, TouchableWithoutFeedback} from 'react-native';
import React, {memo, useState} from 'react';
import fonts from '@constants/fonts';
import colors from '@constants/colors';
import PriceTag from '@assets/svg/PriceTag';
import {heightToDp, widthToDp} from '@constants/Responsive';
import spacing from '@constants/spacing';
import PropTypes from 'prop-types';
import RenderHtml from 'react-native-render-html';
import {symbols} from '@constants/symbols';
import ProductAttributes from '../ProductAttributes';
import {useLocalization} from 'src/utils/hooks/useLocalization';
const PRICE_TAG_SIZE = widthToDp(4);
const COLOR_CIRCLE_SIZE = widthToDp(6);
const SIZE_BOX = widthToDp(9);
const SIZE_BOX_RADIUS = widthToDp(1);
const ProductDescription = ({
    long_description,
    product_name,
    short_description,
    discountedPrice,
    salePrice,
    discountType,
    discount,
    showStrikethroughPrice,
    OutOfStockFlagButton,
    isOutOfStockFlag,
    brand_name,
    attributes,
}) => {
    // localization start
    const {t} = useLocalization();
    const screenName = 'ProductDetail';
    const common = 'Common';

    const [showProductDetail, setShowProductDetail] = useState(false);
    const source = {
        html: `${long_description}`,
    };
    const toggleProductDetail = () => setShowProductDetail(!showProductDetail);
    const icon = !showProductDetail ? '+' : '-';
    const iconText = !showProductDetail
        ? t(`${screenName}.more`)
        : t(`${screenName}.less`);
    return (
        <View style={styles.wrapper}>
            <View style={styles.topSectionWrapper}>
                <Text style={styles.brandNameText}>{brand_name}</Text>
                <Text style={styles.productNameText}>{product_name}</Text>
                {short_description && (
                    <Text style={styles.shortDescriptionText}>{short_description}</Text>
                )}
                <View style={styles.priceSection}>
                    <Text>
                        <Text style={styles.rupee1}>{`${symbols.INDIAN_RUPEE} `}</Text>
                        <Text style={styles.actualPrice}>
                            {`${discountedPrice}`}
                            {'  '}
                        </Text>
                    </Text>
                    {showStrikethroughPrice && (
                        <Text>
                            <Text style={styles.rupee2}>{`${symbols.INDIAN_RUPEE} `}</Text>
                            <Text style={styles.dashedPrice}>{`${salePrice}`}</Text>
                        </Text>
                    )}
                    {showStrikethroughPrice && (
                        <Text style={styles.percentage}>
                            {'  '}
                            {`${discount} ${discountType} ${t(`${common}.off`)}`}
                            {'  '}
                        </Text>
                    )}
                </View>
                <View style={styles.priceTagWrapper}>
                    <PriceTag height={PRICE_TAG_SIZE} width={PRICE_TAG_SIZE} />
                    <Text style={styles.taxesText}>
                        {t(`${screenName}.priceInclusive`)}
                    </Text>
                </View>
                {OutOfStockFlagButton && isOutOfStockFlag && (
                    <Text style={styles.outOfStockText}>
                        {t(`${common}.outOfStock`)}
                    </Text>
                )}
            </View>
            <ProductAttributes attributes={attributes} />
            <View style={styles.descriptionSection}>
                <TouchableWithoutFeedback onPress={toggleProductDetail}>
                    <View style={styles.rowContainer}>
                        <Text style={styles.heading}>
                            {t(`${screenName}.prodDescript`)}
                        </Text>
                        <View style={styles.rowContainer}>
                            <Text style={styles.iconStyle}>{`${icon} `}</Text>
                            <Text style={styles.moreBtn}>{iconText}</Text>
                        </View>
                    </View>
                </TouchableWithoutFeedback>

                {showProductDetail && (
                    <RenderHtml contentWidth={widthToDp(100)} source={source} />
                )}
            </View>
        </View>
    );
};

ProductDescription.propTypes = {
    long_description: PropTypes.string,
    product_name: PropTypes.string,
    short_description: PropTypes.string,
    discountedPrice: PropTypes.string,
    salePrice: PropTypes.string,
    discountType: PropTypes.string,
    discount: PropTypes.string,
    showStrikethroughPrice: PropTypes.bool,
    OutOfStockFlagButton: PropTypes.bool,
    isOutOfStockFlag: PropTypes.bool,
    brand_name: PropTypes.string,
    attributes: PropTypes.array,
};

export default memo(ProductDescription);

const styles = StyleSheet.create({
    wrapper: {},
    topSectionWrapper: {
        marginHorizontal: spacing.SIDE_SPACING,
    },
    productNameText: {
        marginTop: spacing.PRODUCT_DETAIL_V,
        ...fonts.quicksandMedium18,
        color: colors.grey,
    },
    brandNameText: {
        marginTop: spacing.PRODUCT_DETAIL_V,
        ...fonts.quicksandMedium18,
        color: colors.black,
    },
    priceSection: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        marginVertical: spacing.PRODUCT_DETAIL_V,
    },
    actualPrice: {
        ...fonts.quicksandMedium16,
        color: colors.black,
    },
    dashedPrice: {
        ...fonts.quicksandMedium12,
        color: colors.grey,
        textDecorationLine: 'line-through',
    },
    percentage: {
        ...fonts.quicksandMedium16,
        color: colors.green,
    },
    priceTagWrapper: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        alignItems: 'center',
    },
    taxesText: {
        ...fonts.quicksandRegular11,
        color: colors.black,
        marginHorizontal: Math.round(widthToDp(2)),
    },
    colorSection: {
        marginVertical: spacing.PRODUCT_DETAIL_V,
    },
    colorWrapper: {
        flexDirection: 'row',
    },
    heading: {
        ...fonts.quicksandMedium14,
        color: colors.black,
        marginBottom: spacing.PRODUCT_DETAIL_V,
    },
    selectedColorText: {
        ...fonts.quicksandRegular12,
        color: colors.black,
    },
    colors: {
        flexDirection: 'row',
        alignItems: 'center',
        marginTop: spacing.PRODUCT_DETAIL_V,
    },
    colorItem: {
        height: COLOR_CIRCLE_SIZE,
        width: COLOR_CIRCLE_SIZE,
        borderRadius: COLOR_CIRCLE_SIZE / 2,
        marginRight: Math.round(widthToDp(3.5)),
    },
    sizeSection: {
        marginBottom: spacing.PRODUCT_DETAIL_V,
    },
    sizeWrapper: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    sizeItem: {
        height: SIZE_BOX,
        width: SIZE_BOX,
        borderRadius: SIZE_BOX_RADIUS,
        justifyContent: 'center',
        alignItems: 'center',
        marginRight: widthToDp(2),
        borderColor: colors.platinum,
        borderWidth: 1,
        marginVertical: spacing.PRODUCT_DETAIL_V,
    },
    sizeText: {
        ...fonts.quicksandRegular12,
        color: colors.black,
    },
    descriptionSection: {
        marginVertical: spacing.PRODUCT_DETAIL_V,
        paddingHorizontal: spacing.SIDE_SPACING,
        backgroundColor: colors.lotion,
        paddingVertical: heightToDp(2),
    },
    item: {
        alignItems: 'center',
        flexDirection: 'row',
        marginBottom: spacing.PRODUCT_DETAIL_V,
    },
    descriptionText: {
        ...fonts.quicksandRegular12,
        color: colors.black,
        marginLeft: Math.round(widthToDp(4)),
    },
    line: {
        width: Math.round(widthToDp(3)),
        height: 0.5,
        backgroundColor: colors.black,
    },
    deliverySection: {},
    shortDescriptionText: {
        marginTop: spacing.PRODUCT_DETAIL_V,
        ...fonts.quicksandRegular16,
        color: colors.grey,
    },
    rupee1: {
        fontSize: Math.round(widthToDp(4)),
        color: colors.black,
    },
    rupee2: {
        fontSize: Math.round(widthToDp(3.2)),
        color: colors.black,
    },
    outOfStockText: {
        color: colors.red,
        ...fonts.quicksandBold16,
        marginVertical: heightToDp(1),
        letterSpacing: 1,
    },
    rowContainer: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
    },
    moreBtn: {
        color: colors.red,
        ...fonts.quicksandRegular16,
    },
    iconStyle: {
        width: widthToDp(5),
        height: widthToDp(5),
        justifyContent: 'center',
        alignItems: 'center',
        color: colors.red,
        ...fonts.quicksandRegular16,
        textAlign: 'center',
    },
});
