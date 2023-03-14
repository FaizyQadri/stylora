import {View} from 'react-native';
import React, {useCallback, useEffect, useRef, useState} from 'react';
import ProductServices from '@services/ProductServices';
import {useCancelToken} from 'src/utils/hooks/useCancelToken';
import {FAILURE_CODE, SUCCESS_CODE} from '@api/StatusCodes';
import {usePageReloader} from 'src/utils/hooks/usePageReloader';
import WishFlatlist from './components/WishFlatlist';
import {useLoader} from 'src/utils/hooks/useLoader';
import Loader from '@components/Animation/Loader';
import commonStyle from '@styles/commonStyle';
import Header from '@components/Header/Header';
import {useLocalization} from 'src/utils/hooks/useLocalization';

export default function WishList() {
    // localization start
    const {t} = useLocalization();
    const screenName = 'WishList';
    const common = 'Common';

    const {reload} = usePageReloader('WishList');
    const source = useCancelToken();
    const page = useRef(1);
    const [WishListProducts, setWishListProducts] = useState([]);
    const [finished, setFinished] = useState(true);
    const [wishlistLoader, setWishlistLoader] = useLoader('wishlist_page');
    const [totalItems, setTotalItems] = useState(0);

    const onEndReached = () => {
        if (finished) return;
        page.current += 1;
        fetchWishList(page.current);
    };

    const fetchWishList = async page => {
        setWishlistLoader(true);
        try {
            // eslint-disable-next-line no-undef
            const formdata = new FormData();
            formdata.append('page_no', page);
            formdata.append('limit', '10');
            formdata.append('country_id', '1');

            const response = await ProductServices.wish_list(formdata, source);
            if (response.data?.success === SUCCESS_CODE) {
                setTotalItems(response.data.data.total_records);
                const data = response.data.data.result;
                page === 1
                    ? setWishListProducts(data)
                    : setWishListProducts(prevState => prevState.concat(data));
                setFinished(false);
            } else if (response.data?.success === FAILURE_CODE) {
                if (page === 1) {
                    setWishListProducts([]);
                    setTotalItems(0);
                }
                setFinished(true);
            }
        } catch (error) {
            setFinished(true);
            console.log(error, 'error from fetchWishList');
        }
        setWishlistLoader(false);
    };
    const onMounted = useCallback(() => {
        setWishListProducts([]);
        page.current = 1;
        fetchWishList(page.current);
    }, [reload, WishListProducts]);

    const onRefresh = () => {
        onMounted();
    };

    useEffect(() => {
        onMounted();
    }, [reload]);
    const showLoader = wishlistLoader && WishListProducts.length < 1;
    return (
        <View style={[commonStyle.root]}>
            <Header
                title={t(`${screenName}.wishList`)}
                showHomeIcon={false}
                showBackButton={false}
                showItemCountText={true}
                itemsText={`${totalItems} ${t(`${common}.items`)}`}
            />
            {showLoader ? (
                <Loader />
            ) : (
                <WishFlatlist
                    data={WishListProducts}
                    onEndReached={onEndReached}
                    finished={finished}
                    onRefresh={onRefresh}
                    refreshing={false}
                />
            )}
        </View>
    );
}
