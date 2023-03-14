import {
    ActivityIndicator,
    StyleSheet,
    Text,
    TouchableOpacity,
    TouchableWithoutFeedback,
    View,
} from 'react-native';
import React, {useState} from 'react';
import size from '@constants/size';
import spacing from '@constants/spacing';
import fonts from '@constants/fonts';
import colors from '@constants/colors';
import DeleteIcon2 from '@assets/svg/DeleteIcon2';
import DropDownArrow from '@assets/svg/DropDownArrow';
import {heightToDp, widthToDp} from '@constants/Responsive';
import PropTypes from 'prop-types';
import FastImage from 'react-native-fast-image';
import {symbols} from '@constants/symbols';
import DialogueBox from '@components/Modal/DialogueBox';
import {useNavigation} from '@react-navigation/native';
import {useLocalization} from 'src/utils/hooks/useLocalization';

const IMG_SIZE = widthToDp(25);

export default function ItemCard({
    image,
    productName,
    selectedColor,
    selectedSize,
    // selectedSleeve,
    productQuantity,
    salePrice,
    deleteCartItem,
    product_id,
    onSize,
    onQuantity,
    loader,
    discount,
    discountType,
    discountedPrice,
    showStrikethroughPrice,
    category_id,
}) {
    // localization start
    const {t} = useLocalization();
    const common = 'Common';
    const dialougeBox = 'DialogueBox';

    const navigation = useNavigation();
    const dialoguebox = {
        title: t(`${dialougeBox}.delFromBagTitle`),
        message: t(`${dialougeBox}.delFromBagMsg`),
        leftBtnText: 'Cancel',
        rightBtnText: 'Delete',
    };
    const [isVisible, setIsVisible] = useState(false);
    const [deleteLoader, setDeleteLoader] = useState(false);

    const colorStyle = selectedColor.values
        ? {backgroundColor: selectedColor.values}
        : {};

    const onDelete = async () => {
        closeDialogueBox();
        setDeleteLoader(true);
        await deleteCartItem(product_id);
        setDeleteLoader(false);
    };
    const showDialogueBox = () => setIsVisible(true);
    const closeDialogueBox = () => setIsVisible(false);
    const takeMeToProductDetail = () =>
        navigation.navigate('ProductDetail', {
            heading: productName,
            productId: product_id,
            category_id,
        });
    return (
        <TouchableWithoutFeedback onPress={takeMeToProductDetail}>
            <View style={styles.wrapper}>
                <FastImage
                    style={styles.productImage}
                    source={{uri: image}}
                    resizeMode="cover"
                />
                <View style={styles.itemDetailWrapper}>
                    <Text numberOfLines={2} style={styles.itemName}>
                        {productName}
                    </Text>

                    <Text
                        numberOfLines={1}
                        adjustsFontSizeToFit
                        allowFontScaling
                        style={styles.textWrapper}>
                        <Text style={styles.rupee1}>{`${symbols.INDIAN_RUPEE} `}</Text>
                        <Text style={styles.discountedPriceStyle}>
                            {`${discountedPrice}`}
                        </Text>
                        <Text>{'   '}</Text>
                        <Text>
                            <View
                                style={[
                                    styles.dashedPriceWrapper,
                                    !showStrikethroughPrice && styles.hideView,
                                ]}>
                                <Text style={styles.rupee2}>{`${symbols.INDIAN_RUPEE} `}</Text>
                                <Text style={styles.dashedPriceText}>{`${salePrice}`}</Text>
                            </View>
                            <Text>{'  '}</Text>
                        </Text>
                        <Text>{'   '}</Text>
                        {!!showStrikethroughPrice && (
                            <Text style={styles.percentageText}>
                                {`${discount} ${discountType} ${t(`${common}.off`)}`}
                            </Text>
                        )}
                    </Text>
                    <View style={styles.colorWrapper}>
                        <Text style={styles.textColor}>{t(`${common}.color`)}</Text>
                        <View style={[styles.color, colorStyle]} />
                    </View>
                    <View style={styles.dropDownWrapper}>
                        {!!selectedSize.values && (
                            <TouchableOpacity
                                onPress={onSize}
                                disabled={true}
                                style={styles.sizeDropDown}>
                                <Text style={styles.sizeLabel}>
                                    {`${t(`${common}.size`)} ${selectedSize.values || ''}`}
                                </Text>
                                {/* <DropDownArrow width={widthToDp(2)} /> */}
                            </TouchableOpacity>
                        )}
                        {!!productQuantity && (
                            <TouchableOpacity onPress={onQuantity} style={styles.qtyDropDown}>
                                <Text style={styles.sizeLabel}>
                                    {`${t(`${common}.qty`)} ${productQuantity || ''}`}
                                </Text>
                                {loader ? (
                                    <ActivityIndicator color={colors.black} size={widthToDp(3)} />
                                ) : (
                                    <DropDownArrow width={widthToDp(2)} />
                                )}
                            </TouchableOpacity>
                        )}
                    </View>
                </View>
                {deleteLoader ? (
                    <View style={styles.deleteBox}>
                        <ActivityIndicator size={'small'} color={colors.black} />
                    </View>
                ) : (
                    <TouchableOpacity style={styles.deleteBox} onPress={showDialogueBox}>
                        <DeleteIcon2
                            height={size.MY_BAG_DELETE_ICON}
                            width={size.MY_BAG_DELETE_ICON}
                        />
                    </TouchableOpacity>
                )}
                <DialogueBox
                    title={dialoguebox.title}
                    message={dialoguebox.message}
                    leftBtnText={dialoguebox.leftBtnText}
                    rightBtnText={dialoguebox.rightBtnText}
                    isVisible={isVisible}
                    onClose={closeDialogueBox}
                    onDangerButton={onDelete}
                    onCancelButton={closeDialogueBox}
                />
            </View>
        </TouchableWithoutFeedback>
    );
}
ItemCard.propTypes = {
    image: PropTypes.string,
    productName: PropTypes.string,
    selectedColor: PropTypes.object,
    selectedSize: PropTypes.object,
    selectedSleeve: PropTypes.object,
    productQuantity: PropTypes.string,
    salePrice: PropTypes.string,
    deleteCartItem: PropTypes.func,
    product_id: PropTypes.string,
    onQuantity: PropTypes.func,
    onSize: PropTypes.func,
    loader: PropTypes.bool,
    discountType: PropTypes.string,
    discount: PropTypes.string,
    discountedPrice: PropTypes.string,
    showStrikethroughPrice: PropTypes.bool,
    category_id: PropTypes.string,
};
const styles = StyleSheet.create({
    wrapper: {
        marginHorizontal: spacing.SIDE_SPACING,
        flexDirection: 'row',
        alignItems: 'center',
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
        marginBottom: heightToDp(2),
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
    },
    dropDownWrapper: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        width: '100%',
        justifyContent: 'space-between',
        paddingRight: widthToDp(5),
    },
    sizeWrapper: {
        flexDirection: 'row',
        flex: 0.9,
        justifyContent: 'space-between',
    },
    sizeDropDown: {
        borderColor: colors.grey,
        borderWidth: 1,
        borderRadius: 5,
        backgroundColor: colors.white,
        width: widthToDp(20),
        height: heightToDp(3.5),
        flexDirection: 'row',
        justifyContent: 'space-around',
        alignItems: 'center',
    },
    qtyDropDown: {
        borderColor: colors.grey,
        borderWidth: 1,
        borderRadius: 5,
        backgroundColor: colors.white,
        width: widthToDp(19),
        height: heightToDp(3.5),
        flexDirection: 'row',
        justifyContent: 'space-around',
        alignItems: 'center',
    // marginLeft: widthToDp(4),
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
    // ...fonts.quicksandMedium14,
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
    hideView: {
        opacity: 0,
    },
});
