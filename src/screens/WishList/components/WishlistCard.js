import {
    StyleSheet,
    Text,
    View,
    TouchableOpacity,
    ActivityIndicator,
    TouchableWithoutFeedback,
} from 'react-native';
import React, {useState} from 'react';
import PropTypes from 'prop-types';
import FastImage from 'react-native-fast-image';
import size from '@constants/size';
import fonts from '@constants/fonts';
import colors from '@constants/colors';
import {heightToDp, widthToDp} from '@constants/Responsive';
import BagIcon from '@assets/svg/BagIcon';
import DeleteIcon2 from '@assets/svg/DeleteIcon2';
import ProductServices from '@services/ProductServices';
import {SUCCESS_CODE} from '@api/StatusCodes';
import {usePageReloader} from 'src/utils/hooks/usePageReloader';
import {useNavigation} from '@react-navigation/native';
import {symbols} from '@constants/symbols';
import DialogueBox from '@components/Modal/DialogueBox';
import {showToast} from 'src/helpers/utility';
import {
    getCartSessionId,
    setCartSessionId,
} from '@redux/slice/AuthenticationSlice';
import {useDispatch, useSelector} from 'react-redux';
import {saveInLocalStorage, USER_DATA_KEY} from '@storage/appLocalStorage';
import {initAppliedCoupon} from '@redux/slice/OrderSlice';
import {useLocalization} from 'src/utils/hooks/useLocalization';

const DELETE_WRAPPER_SIZE = size.CIRCLE_ICON_WRAPPER;

const WishlistCard = ({
    productName,
    productActualPrice,
    productDiscountedPrice,
    productImage,
    productInCart,
    // wishlistFlagButton,
    cartFlagButton,
    productId,
    discountPercentage,
    discountType,
    showStrikethroughPrice,
    OutOfStockFlagButton,
    isOutOfStockFlag,
    category_id,
}) => {
    // localization start
    const {t} = useLocalization();
    const dialogueBox = 'DialogueBox';
    const common = 'Common';

    const dispatch = useDispatch();
    const cart_session_id = useSelector(getCartSessionId);
    const dialoguebox = {
        title: t(`${dialogueBox}.delWishList`),
        message: t(`${dialogueBox}.delWishListMsg`),
        leftBtnText: t(`${dialogueBox}.cancel`),
        rightBtnText: t(`${dialogueBox}.delete`),
    };
    const navigation = useNavigation();
    const [isVisible, setIsVisible] = useState(false);
    const {reloadPrevScreen: setReloadWishlist} = usePageReloader(
        undefined,
        'WishList',
    );
    const {reloadPrevScreen: setReloadMyBag} = usePageReloader(
        undefined,
        'MyBag',
    );
    const [addLoader, setAddLoader] = useState(false);
    const [deleteLoader, setDeleteLoader] = useState(false);
    const onAddToCart = async () => {
        setAddLoader(true);
        try {
            // eslint-disable-next-line no-undef
            const formdata = new FormData();
            formdata.append('country_id', '1');
            formdata.append('product_id', productId);
            formdata.append('product_quantity', '1');
            cart_session_id && formdata.append('cart_session_id', cart_session_id);
            const response = await ProductServices.add_to_cart(
                formdata,
                undefined,
                cart_session_id,
            );
            setAddLoader(false);
            if (response.data.success === SUCCESS_CODE) {
                const obj = {
                    cart_session_id: response.data.data.data.cart_session_id,
                };
                if (!cart_session_id) {
                    saveInLocalStorage(obj, USER_DATA_KEY);
                    dispatch(setCartSessionId(obj));
                }
                setReloadWishlist();
                setReloadMyBag();
            }
        } catch (error) {
            console.log(error, 'error from onAddToCart');
        } finally {
            setAddLoader(false);
            dispatch(initAppliedCoupon());
        }
    };

    const onDeleteFromWishlist = async () => {
        closeDialogueBox();
        setDeleteLoader(true);
        try {
            // eslint-disable-next-line no-undef
            const formdata = new FormData();
            formdata.append('product_id', productId);
            formdata.append('country_id', '1');
            const response = await ProductServices.remove_from_wishlist(formdata);
            showToast(response.data.message);
            if (response.data.success === SUCCESS_CODE) {
                setReloadWishlist();
            }
        } catch (error) {
            console.log(error, 'error from onDeleteFromWishlist');
        } finally {
            setDeleteLoader(true);
        }
    };

    const onBagButton = () => {
        if (productInCart) {
            navigation.navigate('BottomTabs', {screen: 'MyBag'});
            return;
        } else {
            onAddToCart();
        }
    };

    const showDialogueBox = () => setIsVisible(true);
    const closeDialogueBox = () => setIsVisible(false);
    const showCartButton =
    cartFlagButton && !OutOfStockFlagButton && !isOutOfStockFlag;
    const showOutofStock = OutOfStockFlagButton && isOutOfStockFlag;

    const takeMeToProductDetail = () =>
        navigation.navigate('ProductDetail', {
            heading: productName,
            productId,
            category_id,
        });

    return (
        <TouchableWithoutFeedback onPress={takeMeToProductDetail}>
            <View style={[styles.card]}>
                <View style={[styles.imageWrapper]}>
                    <FastImage source={{uri: productImage}} style={styles.image} />
                    <TouchableOpacity
                        style={styles.deleteIconWrapper}
                        onPress={showDialogueBox}
                        disabled={deleteLoader ? true : false}>
                        {deleteLoader ? (
                            <ActivityIndicator color={colors.black} />
                        ) : (
                            <DeleteIcon2
                                width={size.WISHLIST_DELETE_ICON}
                                height={size.WISHLIST_DELETE_ICON}
                            />
                        )}
                    </TouchableOpacity>
                </View>
                <Text
                    style={[styles.productNameStyle]}
                    numberOfLines={2}
                    ellipsizeMode={'tail'}>
                    {productName}
                    <Text style={styles.noUseText}>{'No Use Text'}</Text>
                </Text>

                <Text
                    numberOfLines={1}
                    adjustsFontSizeToFit
                    allowFontScaling
                    style={[styles.textWrapper]}>
                    <Text style={styles.rupee1}>{`${symbols.INDIAN_RUPEE} `}</Text>
                    <Text style={styles.discountedPriceStyle}>
                        {`${productDiscountedPrice}`}
                    </Text>
                    <Text style={styles.dashedPriceWrapper}>{'   '}</Text>
                    <View style={styles.dashWrapper}>
                        <View
                            style={[
                                styles.dashedPriceWrapper,
                                !showStrikethroughPrice && styles.hidePriceStyle,
                            ]}>
                            <Text style={styles.rupee2}>{`${symbols.INDIAN_RUPEE}`}</Text>
                            <Text> </Text>
                            <Text style={styles.dashedPriceText}>
                                {`${productActualPrice}`}
                            </Text>
                        </View>
                    </View>
                    <Text style={styles.dashedPriceWrapper}>{'   '}</Text>
                    {!!showStrikethroughPrice && (
                        <Text style={styles.percentageText}>
                            {`${discountPercentage} ${discountType} ${t(`${common}.off`)}`}
                        </Text>
                    )}
                </Text>
                {showCartButton && (
                    <TouchableOpacity
                        style={styles.button}
                        onPress={onBagButton}
                        disabled={addLoader ? true : false}>
                        {addLoader ? (
                            <ActivityIndicator color={colors.black} />
                        ) : (
                            <React.Fragment>
                                <BagIcon color={productInCart ? colors.black : undefined} />
                                <Text style={styles.btxText}>
                                    {productInCart
                                        ? t(`${common}.goToBag`)
                                        : t(`${common}.addToBag`)}
                                </Text>
                            </React.Fragment>
                        )}
                    </TouchableOpacity>
                )}
                {showOutofStock && (
                    <View style={styles.outOfStockWrapper}>
                        <Text style={styles.outOfStockText}>
                            {t(`${common}.outOfStock`)}
                        </Text>
                    </View>
                )}
                <DialogueBox
                    title={dialoguebox.title}
                    message={dialoguebox.message}
                    leftBtnText={dialoguebox.leftBtnText}
                    rightBtnText={dialoguebox.rightBtnText}
                    isVisible={isVisible}
                    onClose={closeDialogueBox}
                    onDangerButton={onDeleteFromWishlist}
                    onCancelButton={closeDialogueBox}
                />
            </View>
        </TouchableWithoutFeedback>
    );
};
WishlistCard.propTypes = {
    productName: PropTypes.string,
    productActualPrice: PropTypes.string,
    productDiscountedPrice: PropTypes.string,
    productImage: PropTypes.string,
    productInCart: PropTypes.bool,
    wishlistFlagButton: PropTypes.bool,
    cartFlagButton: PropTypes.bool,
    onBagButton: PropTypes.func,
    productId: PropTypes.string,
    discountPercentage: PropTypes.number,
    discountType: PropTypes.string,
    showStrikethroughPrice: PropTypes.bool,
    OutOfStockFlagButton: PropTypes.bool,
    isOutOfStockFlag: PropTypes.bool,
    category_id: PropTypes.string,
};
export default WishlistCard;

const styles = StyleSheet.create({
    card: {
        flex: 0.46,
    },
    imageWrapper: {
        width: '100%',
    },
    image: {
        width: '100%',
        aspectRatio: 0.9,
        borderRadius: size.WISHLIST_BORDER_RADIUS,
    },
    button: {
        flexDirection: 'row',
        justifyContent: 'center',
        alignItems: 'center',
        borderWidth: 0.9,
        borderRadius: size.WISHLIST_BUTTON_BORDER_RADIUS,
        marginTop: heightToDp(1.5),
        backgroundColor: colors.white,
        height: size.WISHLIST_BAG_BUTTON_HEIGHT,
    },
    btxText: {
        ...fonts.quicksandMedium14,
        color: colors.black,
        marginHorizontal: widthToDp(3),
    },

    productNameStyle: {
        ...fonts.quicksandRegular14,
        color: colors.black,
        marginTop: heightToDp(2),
    },
    productPrice: {
        ...fonts.quicksandMedium14,
        color: colors.black,
    },
    deleteIconWrapper: {
        position: 'absolute',
        bottom: '10%',
        right: '5%',
        zIndex: 1,
        height: DELETE_WRAPPER_SIZE,
        width: DELETE_WRAPPER_SIZE,
        backgroundColor: colors.white,
        borderRadius: DELETE_WRAPPER_SIZE / 2,
        justifyContent: 'center',
        alignItems: 'center',
        shadowColor: '#000',
        shadowOffset: {
            width: 0,
            height: 2,
        },
        shadowOpacity: 0.25,
        shadowRadius: 3.84,
        elevation: 5,
    },
    noUseText: {
        opacity: 0,
        color: colors.white,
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
    },
    rupee1: {
        color: colors.black,
        fontSize: Math.round(widthToDp(3.5)),
    },
    rupee2: {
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
    dashWrapper: {
        transform: [{translateY: 4}],
    },
    outOfStockWrapper: {
        height: size.WISHLIST_BAG_BUTTON_HEIGHT,
        justifyContent: 'center',
        marginTop: heightToDp(1.5),
    },
    outOfStockText: {
        color: colors.red,
        ...fonts.quicksandBold16,
        // marginVertical: heightToDp(1),
        letterSpacing: 1,
        // height: size.WISHLIST_BAG_BUTTON_HEIGHT,
        textAlignVertical: 'center',
    },
    hidePriceStyle: {
        opacity: 0,
    },
});
