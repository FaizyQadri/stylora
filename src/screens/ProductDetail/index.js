import {FlatList, StyleSheet, Text, View} from 'react-native';
import React, {useCallback, useEffect, useMemo, useState} from 'react';
import colors from '@constants/colors';
import ProductBanners from './components/ProductBanners';
import spacing from '@constants/spacing';
import ProductDescription from './components/ProductDescription';
import CustomButton from '@button/CustomButton';
import {heightToDp} from '@constants/Responsive';
import ProductServices from '@services/ProductServices';
import {useCancelToken} from 'src/utils/hooks/useCancelToken';
import {SUCCESS_CODE} from '@api/StatusCodes';
import {useLoader} from 'src/utils/hooks/useLoader';
import Loader from '@components/Animation/Loader';
import {usePageReloader} from 'src/utils/hooks/usePageReloader';
import Header from '@components/Header/Header';
import {useWishlist} from 'src/utils/hooks/useWishlist';
import {useNavigation} from '@react-navigation/native';
import {showToast} from 'src/helpers/utility';
import {
    APP_DATA_KEY,
    saveInLocalStorage,
    USER_DATA_KEY,
} from '@storage/appLocalStorage';
import {useDispatch, useSelector} from 'react-redux';
import {
    getCartSessionId,
    setCartSessionId,
} from '@redux/slice/AuthenticationSlice';
import {guestAccess} from '@constants/staticData';

import {useAccessToken} from 'src/utils/hooks/useAccessToken';
import {useLoginPopup} from 'src/utils/hooks/useLoginPopup';
import {
    getRecentlyViewed,
    updateRecentlyViewedProduct,
} from '@redux/slice/HomeSlice';
import ProductsList from '@components/List/ProductsList';
import fonts from '@constants/fonts';
import {useLocalization} from 'src/utils/hooks/useLocalization';
const BTN_HEIGHT = heightToDp(10);

const ProductDetail = props => {
    // localization start
    const {t} = useLocalization();
    const screenName = 'ProductDetail';
    const common = 'Common';

    const recentlyViewedProduct = useSelector(getRecentlyViewed);
    const {openPopup} = useLoginPopup();
    const cart_session_id = useSelector(getCartSessionId);
    const navigation = useNavigation();
    const wishlist = useWishlist();
    const dispatch = useDispatch();
    const {reloadPrevScreen: reloadMyBag} = usePageReloader(
        'ProductDetail',
        'MyBag',
    );
    const {reloadPrevScreen: reloadProducts} = usePageReloader(
        'ProductDetail',
        'Products',
    );
    const {reloadPrevScreen: reloadWishlist} = usePageReloader(
        'ProductDetail',
        'WishList',
    );
    const {reloadPrevScreen: reloadSearchProducts} = usePageReloader(
        'ProductDetail',
        'SearchProducts',
    );
    const [cartLoader, setCartLoader] = useLoader('add_to_cart');
    const [productLoader, setProductLoader] = useLoader('product');
    // eslint-disable-next-line react/prop-types
    const {productId = '', category_id = ''} = props.route.params;
    const [productDetail, setProductDetail] = useState({});
    const [productList, setProductList] = useState([]);
    const source = useCancelToken();
    const showProductList = productList.length > 0;

    const images = Array.isArray(productDetail?.images)
        ? productDetail?.images
        : [];
    const colors = Array.isArray(productDetail?.attribute_values?.Color)
        ? productDetail?.attribute_values?.Color
        : [];
    const sizes = Array.isArray(productDetail?.attribute_values?.Size)
        ? productDetail?.attribute_values?.Size
        : [];
    const long_description = productDetail?.long_description || '';
    const short_description = productDetail?.short_description || '';
    const product_name = productDetail?.product_name || '';
    const showWishListButton = productDetail?.wishlistFlagButton === '1';
    const inUserWishList = productDetail?.inUserWishListFlag === '1';
    const showAddToBagButton = productDetail?.cartFlagButton === '1';
    const inCartFlag = productDetail?.inCartFlag === '1';
    const discountedPrice = productDetail?.discounted_price || '';
    const salePrice = productDetail?.sale_price || '';
    const discount = productDetail?.discount || 0;
    const discountType = productDetail?.discount_type === 'percent' ? '%' : '';
    const OutOfStockFlagButton = productDetail?.OutOfStockFlagButton === '1';
    const isOutOfStockFlag = productDetail?.isOutOfStockFlag === '1';
    const brand_name = productDetail?.name;
    const non_clickable_attribute_values =
    productDetail?.non_clickable_attribute_values || {};
    let attributes = [];
    for (let [key, value] of Object.entries(non_clickable_attribute_values)) {
        let obj = {...value[0]};
        obj.title = key;
        attributes.push(obj);
    }
    const fetchProductDetail = async () => {
        setProductLoader(true);
        try {
            // eslint-disable-next-line no-undef
            const formdata = new FormData();
            // eslint-disable-next-line react/prop-types
            formdata.append('product_id', productId);
            formdata.append('country_id', '1');
            const response = await ProductServices.product_detail(formdata, source);
            if (response.data.success === SUCCESS_CODE) {
                setProductDetail({
                    ...response.data.data.data[0],
                    toggleHeart: null,
                });
                dispatch(
                    updateRecentlyViewedProduct({
                        ...response.data.data.data[0],
                        wishlistFlagButton: '0',
                        cartFlagButton: '0',
                    }),
                );
            }
        } catch (error) {
            console.log(error, 'from fetchProductDetail');
        }
        setProductLoader(false);
    };

    const fetchProductList = async () => {
        try {
            // eslint-disable-next-line no-undef
            const formdata = new FormData();
            formdata.append('category_id', category_id);
            formdata.append('country_id', '1');
            const response = await ProductServices.product_list(formdata, source);
            if (response.data.success === SUCCESS_CODE) {
                setProductList(response.data.data.result);
            }
        } catch (error) {
            console.log(error, 'from fetchProductList');
        }
    };

    /**
   * @method onBagButton
   * function adds the product in cart on server
   */
    const onBagButton = async () => {
        if (inCartFlag) {
            navigation.navigate('BottomTabs', {screen: 'MyBag'});
        } else {
            setCartLoader(true);
            try {
                // eslint-disable-next-line no-undef
                const formdata = new FormData();
                formdata.append('country_id', '1');
                formdata.append('product_id', productDetail?.id);
                formdata.append('product_quantity', '1');
                cart_session_id && formdata.append('cart_session_id', cart_session_id);
                const response = await ProductServices.add_to_cart(
                    formdata,
                    undefined,
                    cart_session_id,
                );
                showToast(response.data.message);
                if (response.data.success === SUCCESS_CODE) {
                    if (!cart_session_id) {
                        const obj = {
                            cart_session_id: response.data.data.data.cart_session_id,
                        };
                        saveInLocalStorage(obj, USER_DATA_KEY);
                        dispatch(setCartSessionId(obj));
                    }
                    reloadMyBag();
                    setProductDetail(prvState => ({
                        ...prvState,
                        inCartFlag: '1',
                    }));
                }
            } catch (error) {
                console.log(error, 'error from onAddToCart');
            }
            setCartLoader(false);
        }
    };

    /**
   * @method onHeartToggle
   * @returns {null}
   * function that toggles heart
   */
    const onHeartToggle = useCallback(() => {
        if (!guestAccess.canUseWishlist && !useAccessToken()) {
            openPopup();
            return;
        }
        setProductDetail(prevState => ({
            ...prevState,
            inUserWishListFlag: prevState.inUserWishListFlag === '1' ? '0' : '1',
            toggleHeart: !prevState.toggleHeart,
        }));
    }, [productDetail]);

    useEffect(() => {
        fetchProductDetail();
    }, [productId]);

    useEffect(() => {
        if (productDetail?.toggleHeart === null) return;

        if (productDetail?.inUserWishListFlag === '0') {
            wishlist.removeFromWishList(productId).then(() => {
                reloadProducts();
                reloadWishlist();
                reloadSearchProducts();
            });
        } else if (productDetail?.inUserWishListFlag === '1') {
            wishlist.addToWishList(productId).then(() => {
                reloadProducts();
                reloadWishlist();
                reloadSearchProducts();
            });
        }
    }, [productDetail?.toggleHeart]);

    useEffect(() => {
        saveInLocalStorage({recentlyViewedProduct}, APP_DATA_KEY);
    }, [recentlyViewedProduct]);

    useEffect(() => {
        fetchProductList();
    }, [category_id]);

    const banners = useMemo(() => images, [images]);
    return (
        <View style={styles.rootContainer}>
            {productLoader ? (
                <Loader />
            ) : (
                <React.Fragment>
                    <Header
                        // eslint-disable-next-line react/prop-types
                        title={props.route.params?.heading || ''}
                        showBagIcon
                        showHomeIcon={false}
                    />
                    <FlatList
                        data={[1]}
                        showsVerticalScrollIndicator={false}
                        renderItem={() => {
                            return (
                                <React.Fragment>
                                    <ProductBanners
                                        images={banners}
                                        showWishListButton={showWishListButton}
                                        inUserWishList={inUserWishList}
                                        onHeartToggle={onHeartToggle}
                                    />
                                    <ProductDescription
                                        colors={colors}
                                        sizes={sizes}
                                        long_description={long_description}
                                        product_name={product_name}
                                        short_description={short_description}
                                        discountedPrice={String(discountedPrice)}
                                        salePrice={String(salePrice)}
                                        discount={String(discount)}
                                        discountType={String(discountType)}
                                        showStrikethroughPrice={!!Number(discount)}
                                        OutOfStockFlagButton={OutOfStockFlagButton}
                                        isOutOfStockFlag={isOutOfStockFlag}
                                        brand_name={brand_name}
                                        attributes={attributes}
                                    />
                                </React.Fragment>
                            );
                        }}
                        contentContainerStyle={[
                            styles.contentContainerStyle,
                            showAddToBagButton && styles.specificContainerStyle,
                        ]}
                        ListFooterComponentStyle={styles.ListFooterComponentStyle}
                        ListFooterComponent={
                            showProductList && (
                                <React.Fragment>
                                    <Text style={styles.similarText}>
                                        {t(`${screenName}.similarProd`)}
                                    </Text>
                                    <ProductsList
                                        data={productList}
                                        onEndReached={() => null}
                                        finished={true}
                                        listType={'products'}
                                        EmptyIcon={null}
                                        text1={''}
                                        showWishlistButton={false}
                                    />
                                </React.Fragment>
                            )
                        }
                    />
                    {showAddToBagButton && !isOutOfStockFlag && (
                        <View style={styles.absoluteWrapper}>
                            <CustomButton
                                title={
                                    inCartFlag
                                        ? t(`${common}.goToBag`)
                                        : t(`${common}.addToBag`)
                                }
                                onPress={onBagButton}
                                loader={cartLoader}
                            />
                        </View>
                    )}
                </React.Fragment>
            )}
        </View>
    );
};

export default ProductDetail;

const styles = StyleSheet.create({
    rootContainer: {
        flex: 1,
        backgroundColor: colors.white,
    },
    contentContainerStyle: {
        width: '100%',
    },
    absoluteWrapper: {
        width: '100%',
        position: 'absolute',
        bottom: 0,
        height: BTN_HEIGHT,
        justifyContent: 'center',
        alignItems: 'center',
        paddingHorizontal: spacing.SIDE_SPACING,
    },
    specificContainerStyle: {
        paddingBottom: BTN_HEIGHT,
    },
    ListFooterComponentStyle: {
        marginHorizontal: spacing.SIDE_SPACING,
    },
    similarText: {
        ...fonts.quicksandBold16,
        color: colors.black,
        marginBottom: Math.round(heightToDp(3)),
    },
});
