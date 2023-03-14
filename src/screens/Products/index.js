/* eslint-disable react/prop-types */
import {StyleSheet, View} from 'react-native';
import React, {useCallback, useEffect, useMemo, useRef, useState} from 'react';
import ProductsList from '@components/List/ProductsList';
import colors from '@constants/colors';
import FilterBar from './components/FilterBar';
import size from '@constants/size';
import Header from '@components/Header/Header';
import {useCancelToken} from 'src/utils/hooks/useCancelToken';
import {useLoader} from 'src/utils/hooks/useLoader';
import Loader from '@components/Animation/Loader';
import {SUCCESS_CODE} from '@api/StatusCodes';
import ProductServices from '@services/ProductServices';
import AppBottomSheet from '@components/Modal/AppBottomSheet';
import HomeServices from '@services/HomeServices';
import _ from 'lodash';
import {useWishlist} from 'src/utils/hooks/useWishlist';
import {usePageReloader} from 'src/utils/hooks/usePageReloader';
import {guestAccess} from '@constants/staticData';
import {useAccessToken} from 'src/utils/hooks/useAccessToken';
import {useLoginPopup} from 'src/utils/hooks/useLoginPopup';
import WishlistEmpty from '@assets/svg/WishlistEmpty';
import {compareTwoVariables} from 'src/helpers/utility';
import {useLocalization} from 'src/utils/hooks/useLocalization';

const Products = props => {
    // localization start
    const {t} = useLocalization();
    const screenName = 'Products';
    const common = 'Common';

    const selectionType = ['single', 'multiple'];
    const {openPopup} = useLoginPopup();
    const source = useCancelToken();
    const wishlist = useWishlist();
    const addFormData = props.route.params?.addFormData || {};
    const heading = props.route.params?.heading || '';

    const {reload, reloadPrevScreen: setReloadWishlist} = usePageReloader(
        'Products',
        'WishList',
    );

    const [loader, setLoader] = useLoader('product_list');
    const [sortbyLoader, setSortByLoader] = useLoader('sort_by');
    const [filtersLoader, setFiltersLoader] = useLoader('filters');
    const [productCategoryLoader, serProductCategoryLoader] = useLoader(
        'Products_Super_category',
    );

    const [productsFinished, setProductsFinished] = useState(false);
    const [bottomSheet, setBottomSheet] = useState(null);
    const [addExtraStyle, setAddExtraStyle] = useState(false);
    const [refresh, setRefresh] = useState(false);
    const [data, setData] = useState({
        products: [],
        productCount: 0,
        category: [],
        filter: [],
        sort_by: [],
    });

    const [flagsButton, setFlagsButton] = useState({
        category: false,
        sort_by: false,
        filter: false,
        filterFlagsSet: false,
    });
    const [filterIndicator, setFilterIndicator] = useState({
        sort_by: false,
        category: false,
        filter: false,
    });
    const page = useRef(1);
    const selectedFilters = useRef({});
    const previousFilters = useRef({});
    const showFilterBar =
    flagsButton.category || flagsButton.sort_by || flagsButton.filter;

    const showLoader = loader && data.products.length == 0;
    const appBottomSheetConfig = {
        category: {
            snapPoints: ['50%'],
            list: data.category,
            filterKey: 'category',
            loader: productCategoryLoader,
        },
        filter: {
            snapPoints: ['100%'],
            list: data.filter,
            filterKey: 'filter',
            loader: filtersLoader,
        },
        sort_by: {
            snapPoints: ['50%'],
            list: data.sort_by,
            filterKey: 'sort_by',
            loader: sortbyLoader,
        },
    };

    const filtersConfig = {
        brands: {
            display_button_text: t(`${screenName}.brands`),
        },
        discount: {
            display_button_text: t(`${screenName}.discount`),
        },
        price: {
            display_button_text: t(`${screenName}.price`),
        },
        categories: {
            display_button_text: t(`${screenName}.categories`),
        },
        sub_categories: {
            display_button_text: t(`${screenName}.sub_categories`),
        },
    };

    const updateFilterFlags = response => {
        if (flagsButton.filterFlagsSet) return;
        if (response.data.success !== SUCCESS_CODE) return;
        const {data} = response.data;
        let sort_byFlag = data.soryByDisplayButton == 1;
        let categoryFlag = data.categoryDisplayButton == 1;
        let filterFlag = data.filterDisplayButton == 1;
        let count = 0;
        sort_byFlag && (count += 1);
        categoryFlag && (count += 1);
        filterFlag && (count += 1);
        setAddExtraStyle(count < 3 ? true : false);
        setFlagsButton(prevState => ({
            ...prevState,
            sort_by: sort_byFlag,
            category: categoryFlag,
            filter: filterFlag,
            filterFlagsSet: true,
        }));
    };

    const setProductsData = (response, page) => {
        if (response.data.success === SUCCESS_CODE) {
            const {data: responseData} = response.data;
            setData(prevState => {
                if (compareTwoVariables(responseData.result, prevState))
                    return prevState;
                return {
                    ...prevState,
                    products:
            page === 1
                ? responseData.result
                : prevState.products.concat(responseData.result),
                    productCount: responseData.total_records,
                };
            });
        } else {
            if (page === 1) {
                setData(prevState => ({
                    ...prevState,
                    products: [],
                    productCount: 0,
                }));
            }
        }
    };

    const fetchProducts = async page => {
        setLoader(true);
        try {
            // eslint-disable-next-line no-undef
            const formdata = new FormData();
            formdata.append('country_id', '1');
            formdata.append('limit', '10');
            formdata.append('page_no', page);
            //adding data from route
            for (let [key, value] of Object.entries(addFormData)) {
                formdata.append(key, value);
            }
            //adding filter data
            for (let [key, value] of Object.entries(selectedFilters.current)) {
                formdata.append(key, value);
            }
            previousFilters.current = {...selectedFilters.current};

            const response = await ProductServices.product_list(formdata, source);
            setProductsFinished(
                response.data.success === SUCCESS_CODE ? false : true,
            );
            setProductsData(response, page);
            updateFilterFlags(response);
            setLoader(false);
        } catch (error) {
            setProductsFinished(true);
            console.log(error, 'from catch block of fetchProducts');
        } finally {
            setLoader(false);
            setRefresh(false);
        }
    };

    const onMounted = () => {
        page.current = 1;
        fetchProducts(page.current);
    };

    const onEndReached = useCallback(() => {
        if (!productsFinished) {
            page.current += 1;
            fetchProducts(page.current);
        }
    }, [productsFinished]);

    const fetchSortBy = async () => {
        setSortByLoader(true);
        try {
            // eslint-disable-next-line no-undef
            const formdata = new FormData();
            formdata.append('country_id', '1');
            const response = await ProductServices.get_sort_by(formdata, source);
            if (response.data.success === SUCCESS_CODE) {
                const sort_by = response.data.data.map((item, index) => ({
                    ...item,
                    checkboxValue: false,
                    chekboxSelectionType: selectionType[0],
                    index,
                }));
                setData(prevState => ({
                    ...prevState,
                    sort_by: [...sort_by],
                }));
            }
        } catch (error) {
            console.log(error, 'error from fetchSortBy');
        }
        setSortByLoader(false);
    };

    const fetchSuperCategories = async page => {
        serProductCategoryLoader(true);
        try {
            // eslint-disable-next-line no-undef
            const formdata = new FormData();
            formdata.append('country_id', '1');
            formdata.append('page_no', page);
            formdata.append('limit', '10');
            const response = await HomeServices.super_category_listing(
                formdata,
                source,
            );
            if (response.data.success === SUCCESS_CODE) {
                const itemsList = response.data.data.result.map(item => ({
                    ...item,
                    checkboxValue: false,
                    chekboxSelectionType: selectionType[0],
                }));
                setData(prevState => ({
                    ...prevState,
                    category:
            page === 1
                ? [...itemsList]
                : prevState.category.concat([...itemsList]),
                }));
            }
        } catch (error) {
            console.log(error, 'from catch block of fetchSuperCategories');
        }
        serProductCategoryLoader(false);
    };

    const setFilters = (data = []) => {
        let filter = [];
        for (let [key, value] of Object.entries(data)) {
            const hasDiscount =
        key === 'discount' && Object.entries(value)?.length > 0;

            if (key === 'attributes') {
                if (Object.entries(value)?.length > 0) {
                    for (let attribute of value) {
                        let attributeArr =
              attribute?.attribute_value?.map((item, index) => ({
                  ...item,
                  checkboxValue: false,
                  chekboxSelectionType: selectionType[1],
                  index,
              })) || [];
                        let attributeObj = {
                            ...attribute,
                            key,
                            value: attributeArr,
                            filter_key_name: attribute.display_name,
                            chekboxSelectionType: selectionType[1],
                            display_button_text: attribute.display_name,
                            enabledFilter: false,
                            enabledFilterCount: 0,
                        };
                        delete attributeObj['attribute_value'];
                        filter.push(attributeObj);
                    }
                }
            } else if (hasDiscount) {
                let discount = [];
                let index = 0;
                for (let [discountId, discountValue] of Object.entries(value)) {
                    discount.push({
                        display_text: discountValue,
                        id: discountId,
                        chekboxSelectionType: selectionType[1],
                        checkboxValue: false,
                        index,
                    });
                    index++;
                }
                let discountObj = {
                    key,
                    value: discount,
                    filter_key_name: key,
                    chekboxSelectionType: selectionType[1],
                    display_button_text: filtersConfig[key]?.display_button_text,
                    enabledFilter: false,
                    enabledFilterCount: 0,
                };
                filter.push(discountObj);
            } else {
                if (value instanceof Array && value.length > 0) {
                    let valArr =
            value?.map((item, index) => ({
                ...item,
                checkboxValue: false,
                chekboxSelectionType: selectionType[1],
                index,
            })) || [];
                    filter.push({
                        key,
                        value: valArr,
                        chekboxSelectionType: selectionType[1],
                        filter_key_name: key,
                        display_button_text: filtersConfig[key]?.display_button_text || key,
                        enabledFilter: false,
                        enabledFilterCount: 0,
                    });
                }
            }
        }
        setData(prevState => ({
            ...prevState,
            filter,
        }));
    };

    const fetchFilters = async () => {
        setFiltersLoader(true);
        try {
            // eslint-disable-next-line no-undef
            const formdata = new FormData();
            formdata.append('country_id', '1');
            for (let [key, value] of Object.entries(addFormData)) {
                formdata.append(key, value);
            }
            const response = await ProductServices.get_filter(formdata, source);
            if (response.data.success === SUCCESS_CODE) {
                setFilters(response.data.data);
            }
        } catch (error) {
            console.log(error, 'error from fetchFilters');
        }
        setFiltersLoader(false);
    };

    const onAppyFilterButton = (updatedListData, filterKey) => {
        if (filterKey === 'filter') {
            setData(prevState => ({...prevState, filter: updatedListData}));
        } else if (filterKey === 'category') {
            setData(prevState => ({...prevState, category: updatedListData}));
        } else if (filterKey === 'sort_by') {
            setData(prevState => ({...prevState, sort_by: updatedListData}));
        }
    };

    const onResetButton = updatedListData => {
        setData(prevState => ({...prevState, filter: updatedListData}));
    };

    const canApplyFilter = () => {
        let applyingSameFilter =
      JSON.stringify(selectedFilters.current) ===
      JSON.stringify(previousFilters.current);

        return applyingSameFilter ? false : true;
    };

    const openAppBottomSheet = key => setBottomSheet(key);
    const closeAppBottomSheet = () => setBottomSheet('');

    const handleFiltersTask = (
        item = {},
        array = [],
        filterIndicatorObj = {},
        filterObj = {},
        addedFilters = {},
        attribute_key = '',
    ) => {
        if (item.key === 'attributes') {
            let enabledFilter = false;
            let enabledFilterCount = 0;
            array?.map(element => {
                if (element.checkboxValue) {
                    enabledFilterCount++;
                    enabledFilter = true;
                    filterIndicatorObj.filter = true;
                    filterObj[`filter[${item.id}][${element.index}]`] = element.id;
                }
                addedFilters[item.filter_key_name] = {
                    value: enabledFilter,
                    enabledFilterCount,
                };
            });
        } else {
            let filterArr = [];
            let enabledFilter = false;
            array?.map(
                element => element.checkboxValue && filterArr.push(element.id),
            );
            if (filterArr.length > 0) {
                enabledFilter = true;
                filterIndicatorObj.filter = true;
                filterObj[attribute_key] = filterArr.join(',');
            }
            addedFilters[item.filter_key_name] = {
                value: enabledFilter,
                enabledFilterCount: filterArr.length,
            };
        }
    };

    const setFilterFormData = () => {
        let filterObj = {};
        const addedFilters = {};
        const filterIndicatorObj = {
            sort_by: false,
            category: false,
            filter: false,
        };

        for (let item of data.filter) {
            if (item.key === 'attributes') {
                handleFiltersTask(
                    item,
                    item.value,
                    filterIndicatorObj,
                    filterObj,
                    addedFilters,
                );
            } else if (item.key === 'discount') {
                handleFiltersTask(
                    item,
                    item.value,
                    filterIndicatorObj,
                    filterObj,
                    addedFilters,
                    'discount',
                );
            } else if (item.key === 'price') {
                handleFiltersTask(
                    item,
                    item.value,
                    filterIndicatorObj,
                    filterObj,
                    addedFilters,
                    'price',
                );
            } else if (item.key === 'brands') {
                handleFiltersTask(
                    item,
                    item.value,
                    filterIndicatorObj,
                    filterObj,
                    addedFilters,
                    'brand_id',
                );
            } else if (item.key === 'categories') {
                handleFiltersTask(
                    item,
                    item.value,
                    filterIndicatorObj,
                    filterObj,
                    addedFilters,
                    'category_id',
                );
            } else if (item.key === 'sub_categories') {
                handleFiltersTask(
                    item,
                    item.value,
                    filterIndicatorObj,
                    filterObj,
                    addedFilters,
                    'sub_category_id',
                );
            }
        }

        data.sort_by?.some(element => {
            if (element.checkboxValue) {
                filterObj['order_by'] = element.order_by;
                filterObj['sort_by'] = element.sort_by;
                filterIndicatorObj.sort_by = true;
                return true;
            }
        });
        data.category?.some(element => {
            if (element.checkboxValue) {
                filterObj['super_category_id'] = element.id;
                filterIndicatorObj.category = true;
                return true;
            }
        });
        const cloneFilters = [...data.filter];
        cloneFilters.forEach(item => {
            if (addedFilters[item.filter_key_name]) {
                item.enabledFilter = addedFilters[item.filter_key_name].value;
                item.enabledFilterCount =
          addedFilters[item.filter_key_name].enabledFilterCount;
            } else {
                item.enabledFilter = false;
                item.enabledFilterCount = 0;
            }
        });
        setData(prevState => ({...prevState, filter: cloneFilters}));
        if (!compareTwoVariables(filterIndicatorObj, filterIndicator)) {
            setFilterIndicator(filterIndicatorObj);
        }
        selectedFilters.current = filterObj;
    };

    const onCloseBottomSheet = () => {
        setFilterFormData();
        if (canApplyFilter()) {
            setData(prevState => ({
                ...prevState,
                products: [],
                productCount: 0,
            }));
            onMounted();
        }
    };

    const onWishlistButton = useCallback(
        productId => {
            if (!guestAccess.canUseWishlist && !useAccessToken()) {
                openPopup();
                return;
            }
            const cloneProducts = [...data.products];
            const targetIndex = cloneProducts.findIndex(
                item => item.id === productId,
            );
            cloneProducts[targetIndex].inUserWishListFlag =
        cloneProducts[targetIndex].inUserWishListFlag === '1' ? '0' : '1';
            setData(prevState => ({...prevState, products: cloneProducts}));
            if (cloneProducts[targetIndex].inUserWishListFlag === '1') {
                wishlist.addToWishList(productId).then(() => {
                    setReloadWishlist();
                });
            } else {
                wishlist.removeFromWishList(productId).then(() => setReloadWishlist());
            }
        },
        [data, reload],
    );

    useEffect(() => {
        onMounted();
    }, [reload]);

    useEffect(() => {
        if (bottomSheet === '') {
            onCloseBottomSheet();
            return;
        }
        if (!bottomSheet) return;
        if (bottomSheet === 'sort_by' && data.sort_by.length === 0) {
            fetchSortBy();
        } else if (bottomSheet === 'category' && data.category.length === 0) {
            fetchSuperCategories(1);
        } else if (bottomSheet === 'filter' && data.filter.length === 0) {
            fetchFilters();
        }
    }, [bottomSheet]);

    const productListData = useMemo(
        () => ({
            contentContainerStyle: styles.contentContainerStyle,
            data: data?.products,
        }),
        [data.products],
    );

    const onRefresh = () => {
        setRefresh(true);
        onMounted();
    };

    return (
        <View style={[styles.root]}>
            <Header
                title={heading}
                showItemCountText
                itemsText={`${data.productCount} ${t(`${common}.items`)}`}
                showSearchIcon
                showBagIcon
                showHomeIcon={false}
            />
            {showLoader ? (
                <Loader />
            ) : (
                <React.Fragment>
                    <ProductsList
                        data={productListData.data}
                        contentContainerStyle={productListData.contentContainerStyle}
                        onEndReached={onEndReached}
                        finished={productsFinished}
                        listType={'products'}
                        onWishlistButton={onWishlistButton}
                        EmptyIcon={WishlistEmpty}
                        text1={t(`${screenName}.noData`)}
                        onRefresh={onRefresh}
                        refreshing={refresh}
                    />
                    {showFilterBar && (
                        <FilterBar
                            openAppBottomSheet={openAppBottomSheet}
                            sort_byFlag={flagsButton.sort_by}
                            categoryFlag={flagsButton.category}
                            filterFlag={flagsButton.filter}
                            addExtraStyle={addExtraStyle}
                            filterIndicator={filterIndicator}
                        />
                    )}
                    {!!bottomSheet && (
                        <AppBottomSheet
                            snapPoints={appBottomSheetConfig[bottomSheet].snapPoints}
                            closeAppBottomSheet={closeAppBottomSheet}
                            sheetType={bottomSheet}
                            list={_.cloneDeep(appBottomSheetConfig[bottomSheet].list)}
                            setFilters={setFilters}
                            isVisible={!!bottomSheet}
                            loader={appBottomSheetConfig[bottomSheet].loader}
                            onAppyFilterButton={onAppyFilterButton}
                            onResetButton={onResetButton}
                        />
                    )}
                </React.Fragment>
            )}
        </View>
    );
};

export default Products;

const styles = StyleSheet.create({
    root: {
        flex: 1,
        backgroundColor: colors.white,
    },
    contentContainerStyle: {
        paddingBottom: size.PRODUCT_FILTER_BAR_HEIGHT,
    },
});
