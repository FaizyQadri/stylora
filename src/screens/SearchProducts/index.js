import {Keyboard, StyleSheet, View} from 'react-native';
import React, {useEffect, useRef, useState} from 'react';
import commonStyle from '@styles/commonStyle';
import Header from '@components/Header/Header';
import ProductSearchBar from './components/ProductSearchBar';
import ProductsList from '@components/List/ProductsList';
import ProductServices from '@services/ProductServices';
import {FAILURE_CODE, SUCCESS_CODE} from '@api/StatusCodes';
import {useCancelToken} from 'src/utils/hooks/useCancelToken';
import SearchEmpty from '@assets/svg/SearchEmpty';
import {useWishlist} from 'src/utils/hooks/useWishlist';
import {usePageReloader} from 'src/utils/hooks/usePageReloader';
import {useLoader} from 'src/utils/hooks/useLoader';
import Loader from '@components/Animation/Loader';
import {guestAccess} from '@constants/staticData';
import {useAccessToken} from 'src/utils/hooks/useAccessToken';
import {useLoginPopup} from 'src/utils/hooks/useLoginPopup';
import {
    APP_DATA_KEY,
    retreiveFromLocalStorage,
    saveInLocalStorage,
} from '@storage/appLocalStorage';
import {useLocalization} from 'src/utils/hooks/useLocalization';
import {useNavigation} from '@react-navigation/native';
const Recent_Search_Limit = 6;

const SearchProducts = () => {
    // localization start
    const {t} = useLocalization();
    const screenName = 'SearchProducts';

    const {openPopup} = useLoginPopup();
    const {reload, reloadPrevScreen: setReloadWishlist} = usePageReloader(
        'SearchProducts',
        'WishList',
    );
    const [loader, setLoader] = useLoader('SearchProducts');
    const wishlist = useWishlist();
    const source = useCancelToken();
    const [products, setProducts] = useState([]);
    const [search, setSearch] = useState('');
    const [recentSearched, setRecentSearched] = useState([]);
    const [finished, setFinished] = useState(true);
    const page_no = useRef(0);
    const navigation = useNavigation();
    const showLoader = loader && products.length === 0;
    const onEndReached = () => {
        if (!finished) {
            page_no.current++;
            fetchProducts(page_no.current);
        }
    };

    const updateRecentSearch = () => {
        setRecentSearched(prevState => {
            const cloneState = [...prevState];
            const targetIndex = cloneState.indexOf(search, 0);

            if (targetIndex === -1) {
                cloneState.unshift(search);
            } else {
                cloneState.splice(targetIndex, 1);
                cloneState.unshift(search);
            }
            if (cloneState.length >= Recent_Search_Limit) {
                const updatedState = cloneState.slice(0, Recent_Search_Limit);
                return updatedState;
            }
            return cloneState;
        });
    };

    const fetchProducts = async page => {
        setLoader(true);
        try {
            // eslint-disable-next-line no-undef
            const formdata = new FormData();
            formdata.append('country_id', '1');
            formdata.append('limit', '10');
            formdata.append('page_no', page);
            formdata.append('search', search);
            if (search) {
                updateRecentSearch();
            }
            const response = await ProductServices.product_list(formdata, source);
            if (response.data?.success === SUCCESS_CODE) {
                setFinished(false);
                if (page === 1) {
                    setProducts(response.data.data.result);
                } else {
                    setProducts(prevState => prevState.concat(response.data.data.result));
                }
            } else if (response.data?.success === FAILURE_CODE) {
                setFinished(true);
                if (page === 1) {
                    setProducts([]);
                }
            }
        } catch (error) {
            setFinished(true);
            console.log(error, 'from catch block of fetchProducts');
        }
        setLoader(false);
    };

    const onMounted = () => {
        page_no.current = 1;
        fetchProducts(page_no.current);
    };

    const onXButton = clearAll => {
        setSearch('');
        if (clearAll === 'clearAll') {
            setRecentSearched([]);
        }
    };

    const onWishlistButton = productId => {
        if (!guestAccess.canUseWishlist && !useAccessToken()) {
            openPopup();
            return;
        }
        const cloneProducts = [...products];
        const targetIndex = cloneProducts.findIndex(item => item.id === productId);
        cloneProducts[targetIndex].inUserWishListFlag =
      cloneProducts[targetIndex].inUserWishListFlag === '1' ? '0' : '1';
        setProducts(cloneProducts);
        if (cloneProducts[targetIndex].inUserWishListFlag === '1') {
            wishlist.addToWishList(productId).then(() => {
                setReloadWishlist();
            });
        } else {
            wishlist.removeFromWishList(productId).then(() => setReloadWishlist());
        }
    };

    const onDeleteRecentSearch = async id => {
        const cloneRecentSearch = [...recentSearched];
        cloneRecentSearch.splice(id, 1);
        setRecentSearched(cloneRecentSearch);
    };

    const getRecentlySearched = async () => {
        const data = await retreiveFromLocalStorage(APP_DATA_KEY);
        if (!data?.recentSearch) return;
        setRecentSearched(data.recentSearch);
    };

    const onSearchItem = value => setSearch(value);

    useEffect(() => {
        saveInLocalStorage({recentSearch: recentSearched}, APP_DATA_KEY);
    }, [recentSearched]);

    useEffect(() => {
        getRecentlySearched();
    }, []);

    useEffect(() => {
        const delayDebnc = setTimeout(() => {
            if (!search) {
                setFinished(true);
                setProducts([]);
            } else {
                onMounted();
            }
        }, 500);
        return () => clearTimeout(delayDebnc);
    }, [search, reload]);

    const showRecentSearchList =
    products.length === 0 && !showLoader && search === '';

    const isEmpty = search === '' || (search !== '' && products.length <= 0);

    useEffect(() => {
        const subscribe = navigation.addListener('beforeRemove', () => {
            Keyboard.dismiss();
        });

        return () => {
            subscribe();
        };
    }, []);

    return (
        <View style={[commonStyle.root]}>
            <Header title="Search" showHomeIcon={false} />
            <ProductSearchBar
                value={search}
                onChangeText={setSearch}
                onXButton={onXButton}
                recentSearched={showRecentSearchList ? recentSearched : []}
                onDeleteRecentSearch={onDeleteRecentSearch}
                onSearchItem={onSearchItem}
            />
            {showLoader ? (
                <Loader />
            ) : (
                <ProductsList
                    data={products}
                    contentContainerStyle={styles.contentContainerStyle}
                    onEndReached={onEndReached}
                    finished={finished}
                    listType={'products'}
                    onWishlistButton={onWishlistButton}
                    text1={isEmpty ? t(`${screenName}.isEmpty`) : ''}
                    EmptyIcon={isEmpty ? SearchEmpty : null}
                />
            )}
        </View>
    );
};

export default SearchProducts;

const styles = StyleSheet.create({});
