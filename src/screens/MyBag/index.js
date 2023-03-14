/* eslint-disable react/prop-types */
import { StyleSheet, View } from 'react-native';
import React, { useEffect, useState } from 'react';
import colors from '@constants/colors';
import ItemList from './components/list/ItemList';
import Header from '@components/Header/Header';
import ProductServices from '@services/ProductServices';
import { useCancelToken } from 'src/utils/hooks/useCancelToken';
import { FAILURE_CODE, SUCCESS_CODE } from '@api/StatusCodes';
import { useLoader } from 'src/utils/hooks/useLoader';
import Loader from '@components/Animation/Loader';
import { usePageReloader } from 'src/utils/hooks/usePageReloader';
import AppModalBottomSheet from '@components/Modal/AppModalBottomSheet';
import { appModalBottomSheetRef } from '@constants/refs';
import { showToast } from 'src/helpers/utility';
import { saveInLocalStorage, USER_DATA_KEY } from '@storage/appLocalStorage';
import { useDispatch, useSelector } from 'react-redux';
import {
    getMyBagInfo,
    initMyBagInfo,
    setMyBagInfo,
} from '@redux/slice/MyBagSlice';
import { getCartSessionId } from '@redux/slice/AuthenticationSlice';
import * as _ from 'lodash';
import { initAppliedCoupon } from '@redux/slice/OrderSlice';
import { useLocalization } from 'src/utils/hooks/useLocalization';

export default function MyBag() {
    // localization start
    const { t } = useLocalization();
    const screenName = 'MyBag';
    const common = 'Common';

    const cart_session_id = useSelector(getCartSessionId);
    const dispatch = useDispatch();
    const { reloadPrevScreen: setReloadWishlist } = usePageReloader(
        'MyBag',
        'WishList',
    );
    const source = useCancelToken();
    const [bagLoader, setBagLoader] = useLoader('my_bag');
    const mybag = useSelector(getMyBagInfo);
    const [bottomSheet, setBottomSheet] = useState({});
    const billingDetail = {
        user_choice_currency_symbol: mybag?.user_choice_currency_symbol ?? '',
        bag_total: mybag?.bag_total ?? '',
        product_discount: mybag?.product_discount ?? '',
        coupon_discount: mybag?.coupon_discount ?? '',
        delivery_charges: mybag?.delivery_charges ?? '',
        grand_total: mybag?.grand_total ?? '',
        for_free_delivery_add: mybag?.for_free_delivery_add ?? 0,
    };
    const total_cart_items = mybag?.total_cart_items || '0';
    const max_quantity_to_show = !isNaN(
        Number(bottomSheet?.detail?.max_quantity_to_show),
    )
        ? Number(bottomSheet?.detail?.max_quantity_to_show)
        : 0;
    const current_stock = !isNaN(Number(bottomSheet?.detail?.current_stock))
        ? Number(bottomSheet?.detail?.current_stock)
        : 0;
    const sheetConfig = {
        colors: {
            snapPoints: ['50%'],
        },
        quantity: {
            snapPoints: ['28%'],
            maxQuantityRange:
                current_stock < max_quantity_to_show
                    ? current_stock
                    : max_quantity_to_show === 0
                        ? current_stock
                        : max_quantity_to_show,
            // isOutOfStock:
            //     bottomSheet?.detail?.OutOfStockFlagButton === '0' ||
            //     bottomSheet?.detail?.isOutOfStockFlag === '0',
        },
    };
    const fetchMyBags = async () => {
        setBagLoader(true);
        try {
            // eslint-disable-next-line no-undef
            const formdata = new FormData();
            formdata.append('country_id', '1');
            const response = await ProductServices.cart_list(formdata, source);
            if (response.data?.success === SUCCESS_CODE) {
                const cloneResponseData = { ...response.data.data };
                cloneResponseData.result?.forEach(item => (item.loader = false)) || [];
                const data = { myBagInfo: cloneResponseData };
                saveInLocalStorage(data, USER_DATA_KEY);
                dispatch(setMyBagInfo(data));
            } else if (response.data?.success === FAILURE_CODE) {
                dispatch(initMyBagInfo());
                saveInLocalStorage({ myBagInfo: {} }, USER_DATA_KEY);
            }
        } catch (error) {
            console.log(error, 'error from fetchMyBags');
        }
        setBagLoader(false);
    };

    const deleteCartItem = async product_id => {
        try {
            // eslint-disable-next-line no-undef
            const formdata = new FormData();
            formdata.append('country_id', '1');
            formdata.append('product_id', product_id);
            cart_session_id && formdata.append('cart_session_id', cart_session_id);
            const response = await ProductServices.delete_from_cart(
                formdata,
                source,
                cart_session_id,
            );
            showToast(response.data.message);
            if (response.data.success === SUCCESS_CODE) {
                fetchMyBags();
                setReloadWishlist();
            }
            return Promise.resolve();
        } catch (error) {
            console.log(error, 'error from deleteCartItem');
            return Promise.reject();
        } finally {
            dispatch(initAppliedCoupon());
        }
    };

    const openBottomSheetModal = item => setBottomSheet(item);

    const closeBottomSheetModal = () => {
        setBottomSheet({});
    };

    const setLoader = (product_id, loader) => {
        const cloneMyBag = _.cloneDeep(mybag);
        const targetIndex = cloneMyBag?.result?.findIndex(
            item => product_id === item.product_id,
        );
        if (targetIndex === -1) return;
        cloneMyBag.result[targetIndex].loader = loader;
        dispatch(setMyBagInfo({ myBagInfo: cloneMyBag }));
    };

    const onUpdateCartItem = async (appendData = {}) => {
        let product_id = bottomSheet.product_id;
        let selectedQuantity = appendData?.selectedQuantity;
        if (!selectedQuantity) return;
        setLoader(product_id, true);
        try {
            // eslint-disable-next-line no-undef
            const formdata = new FormData();
            formdata.append('country_id', '1');
            formdata.append('product_id', product_id);
            selectedQuantity && formdata.append('product_quantity', selectedQuantity);
            cart_session_id && formdata.append('cart_session_id', cart_session_id);
            const response = await ProductServices.cart_update(formdata);
            setLoader(product_id, false);
            if (response.data.success === SUCCESS_CODE) {
                fetchMyBags();
            } else {
                showToast(response.data.message);
            }
        } catch (error) {
            setLoader(product_id, false);
            console.log(error, 'from catch onUpdateCartItem');
        } finally {
            dispatch(initAppliedCoupon());
        }
    };

    const onRefresh = () => fetchMyBags();

    useEffect(() => {
        fetchMyBags();
    }, []);

    useEffect(() => {
        if (!bottomSheet.type) return;
        appModalBottomSheetRef.current?.present();
    }, [bottomSheet]);

    return (
        <View style={[styles.main]}>
            <Header
                title={t(`${screenName}.myBagTitle`)}
                itemsText={`${total_cart_items} ${t(`${common}.items`)}`}
                showItemCountText
                showBackButton={false}
            />

            <ItemList
                data={mybag?.result || []}
                billingDetail={billingDetail}
                deleteCartItem={deleteCartItem}
                openBottomSheetModal={openBottomSheetModal}
                onRefresh={onRefresh}
                refreshing={false}
            />
            <Loader
                isVisible={bagLoader}
                wrapperType={'modal'}
                containerStyle={styles.containerStyle}
            />
            {!!bottomSheet?.type && (
                <AppModalBottomSheet
                    snapPoints={sheetConfig[bottomSheet.type].snapPoints}
                    sheetType={bottomSheet.type}
                    closeBottomSheetModal={closeBottomSheetModal}
                    isVisible={true}
                    onUpdateCartItem={onUpdateCartItem}
                    productQuantity={bottomSheet?.product_quantity}
                    enableContentPanningGesture={false}
                    maxQuantityRange={
                        sheetConfig[bottomSheet.type]?.maxQuantityRange ?? 0
                    }
                />
            )}
        </View>
    );
}

const styles = StyleSheet.create({
    main: {
        flex: 1,
        backgroundColor: colors.white,
    },
    containerStyle: {
        backgroundColor: 'transparent',
    },
});
