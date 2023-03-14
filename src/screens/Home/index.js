// import {SUCCESS_CODE} from '@api/StatusCodes';
import { SUCCESS_CODE } from '@api/StatusCodes';
import Loader from '@components/Animation/Loader';
import { heightToDp } from '@constants/Responsive';
import size from '@constants/size';
import staticimages from '@constants/staticimages';
import { getRecentlyViewed } from '@redux/slice/HomeSlice';
import HomeServices from '@services/HomeServices';
import commonStyle from '@styles/commonStyle';
import React, { useEffect, useRef, useState } from 'react';
import { View, StyleSheet, FlatList } from 'react-native';
import Animated, { Value } from 'react-native-reanimated';
import { useSelector } from 'react-redux';
import { addExtraData, allSettled } from 'src/helpers/utility';
import { useCancelToken } from 'src/utils/hooks/useCancelToken';
import { useLoader } from 'src/utils/hooks/useLoader';
import BottomIcons from './components/BottomIcons';
import HomeHeader from './components/HomeHeader';
// import HomeSkeleton from './components/HomeSkeleton';
import BrandsList from './components/list/BrandsList';
import HomeBannersList from './components/list/HomeBannersList';
import HomeCategoriesList from './components/list/HomeCategoriesList';
import ProductCategoryList from './components/list/ProductCategoryList';
import ProductsList from './components/list/ProductsList';
import SectionList from './components/list/SectionList';

const AnimatedFlatlist = Animated.createAnimatedComponent(FlatList);
const Home = () => {
    const source = useCancelToken();
    const recentlyViewedProduct = useSelector(getRecentlyViewed);
    const [data, setData] = useState({
        super_category: [],
        brands: [],
        banners: [],
        categories: [],
        products: [],
        // bottomIcons: [],
        showSeeAllForBrands: true,
        showSeeAllForCategories: true,
    });
    const [finishedCollection, setFinishedCollection] = useState(false);
    const [loader, setLoader] = useLoader('home_api');
    const scrollY = new Value(0);
    const page_no = useRef(1);
    const showBrands = data.brands.length > 0;
    const showCategories = data.categories.length > 0;

    const onScroll = Animated.event([
        { nativeEvent: { contentOffset: { y: scrollY } } },
    ]);

    const fetchSuperCategoriesList = async () => {
        const obj = { listing_name: 'super_category', list: [] };
        try {
            // eslint-disable-next-line no-undef
            const formdata = new FormData();
            formdata.append('country_id', '1');
            const response = await HomeServices.super_category_listing(
                formdata,
                source,
            );
            obj.list = response.data.data.result;
            return Promise.resolve(obj);
        } catch (error) {
            console.log(error, 'from catch block of fetchSuperCategoriesList');
            return Promise.reject(obj);
        }
    };

    const fetchBrandsListing = async () => {
        const obj = { listing_name: 'brands', list: [] };
        try {
            // eslint-disable-next-line no-undef
            const formdata = new FormData();
            formdata.append('country_id', '1');
            formdata.append('is_featured', '1');
            const response = await HomeServices.brand_listing(formdata, source);
            obj.list = addExtraData(response.data.data.result);
            return Promise.resolve(obj);
        } catch (error) {
            console.log(error, 'from catch block of fetchBrandsListing');
            return Promise.reject(obj);
        }
    };

    const fetchBanners = async () => {
        const obj = { listing_name: 'banners', list: [] };
        try {
            // eslint-disable-next-line no-undef
            const formdata = new FormData();
            formdata.append('country_id', '1');
            const response = await HomeServices.banners_list(formdata, source);
            obj.list = response.data.data.result;
            return Promise.resolve(obj);
        } catch (error) {
            console.log(error, 'from catch block of fetchBanners');
            return Promise.reject(obj);
        }
    };

    const fetchCategories = async () => {
        const obj = { listing_name: 'categories', list: [] };
        try {
            // eslint-disable-next-line no-undef
            const formdata = new FormData();
            formdata.append('country_id', '1');
            const response = await HomeServices.category_list(formdata, source);
            obj.list = addExtraData(response.data.data.result);
            return Promise.resolve(obj);
        } catch (error) {
            console.log(error, 'from catch block of fetchCategories');
            return Promise.reject(obj);
        }
    };

    const compareFunction = (a, b) => {
        const element1 = Number(a.sequence);
        const element2 = Number(b.sequence);
        return element1 - element2;
    };

    const fetchCollection = async page => {
        try {
            // eslint-disable-next-line no-undef
            const formdata = new FormData();
            formdata.append('country_id', '1');
            formdata.append('page_no', page || 1);
            formdata.append('limit', '10');
            const response = await HomeServices.collection_list(
                formdata,
                source,
            );
            if (response.data.success === SUCCESS_CODE) {
                // let bottomIcons = [];
                const collections = response.data.data.result;
                const products = collections.filter(item => {
                    // if (item.type === 'single') {
                    //     bottomIcons.push(...item.collection_data);
                    // }
                    return item.type === 'product' || item.type === 'multiple';
                });
                setData(pvState => ({
                    ...pvState,
                    products:
                        page === 1
                            ? products.sort(compareFunction)
                            : pvState.products
                                .concat(products)
                                .sort(compareFunction),
                }));
                setFinishedCollection(false);
            } else {
                setFinishedCollection(true);
            }

            return Promise.resolve({});
        } catch (error) {
            setFinishedCollection(true);
            console.log(error, 'from catch block of fetchCollection');
            return Promise.reject({});
        }
    };

    const onMounted = () => {
        page_no.current = 1;
        setLoader(true);
        allSettled([
            fetchSuperCategoriesList(),
            fetchBrandsListing(),
            fetchBanners(),
            fetchCategories(),
            fetchCollection(page_no.current),
        ])
            .then(data => {
                data.forEach(item => {
                    if (item.state === 'fulfilled') {
                        setData(pvState => ({
                            ...pvState,
                            [item.data.listing_name]: item.data.list,
                        }));
                    }
                });
            })
            .catch(error =>
                console.log(`Error in executing onMounted from home${error}`),
            )
            .finally(() => {
                setLoader(false);
            });
    };

    const onEndReached = () => {
        if (!finishedCollection) {
            page_no.current += 1;
            fetchCollection(page_no.current);
        }
    };

    const onRefresh = () => {
        onMounted();
    };

    useEffect(() => {
        onMounted();
    }, []);

    return (
        <View style={[commonStyle.root]}>
            {loader ? (
                <Loader />
            ) : (
                <React.Fragment>
                    <HomeHeader scrollY={scrollY} loader={loader} />
                    <AnimatedFlatlist
                        data={[1]}
                        bounces={false}
                        scrollEventThrottle={16}
                        onScroll={onScroll}
                        refreshing={loader}
                        onRefresh={onRefresh}
                        progressViewOffset={size.HOME_HEADER_HIEGHT}
                        onEndReached={onEndReached}
                        onEndReachedThreshold={0.5}
                        showsVerticalScrollIndicator={false}
                        contentContainerStyle={styles.contentContainerStyle}
                        ListFooterComponent={() => {
                            return (
                                !finishedCollection && (
                                    <Loader
                                        lottieSource={staticimages.loader1}
                                        containerStyle={
                                            commonStyle.listFooterLoaderContainer
                                        }
                                        animatedLoaderStyle={
                                            commonStyle.listFooterLoader
                                        }
                                    />
                                )
                            );
                        }}
                        renderItem={() => {
                            return (
                                <React.Fragment>
                                    <HomeCategoriesList
                                        data={data.super_category}
                                    />
                                    <HomeBannersList data={data.banners} />
                                    {data.products.map((product, index) => {
                                        const isTypeProduct =
                                            product.type === 'product' &&
                                            product?.collection_data[0]
                                                ?.display_data.length > 0;
                                        const isTypeMultiple =
                                            product.type === 'multiple';
                                        const showBrandsSection = showBrands && index === 2;
                                        const showCategoriesSection = showCategories && index === 2;
                                        return (
                                            <React.Fragment
                                                key={product.sequence}>
                                                {isTypeProduct && (
                                                    <ProductsList
                                                        data={
                                                            product
                                                                ?.collection_data[0]
                                                                .display_data
                                                        }
                                                        title={
                                                            product
                                                                ?.collection_data[0]
                                                                .title
                                                        }
                                                        short_description={
                                                            product
                                                                ?.collection_data[0]
                                                                .short_description
                                                        }
                                                        collections_id={
                                                            product
                                                                ?.collection_data[0]
                                                                .id
                                                        }
                                                        total_product_records={
                                                            product
                                                                ?.collection_data
                                                                .total_product_records
                                                        }
                                                        key={index}
                                                    />
                                                )}
                                                {isTypeMultiple && (
                                                    <SectionList
                                                        data={
                                                            product?.collection_data
                                                        }
                                                    />
                                                )}
                                                {showBrandsSection && (
                                                    <BrandsList
                                                        data={data.brands}
                                                        showSeeAllButton={
                                                            data.showSeeAllForBrands
                                                        }
                                                    />
                                                )}
                                                {showCategoriesSection && (
                                                    <ProductCategoryList
                                                        data={data.categories}
                                                        showSeeAllButton={
                                                            data.showSeeAllForCategories
                                                        }
                                                    />
                                                )}
                                            </React.Fragment>
                                        );
                                    })}


                                    {recentlyViewedProduct?.collection_data[0]
                                        .display_data.length > 0 &&
                                        finishedCollection && (
                                        <ProductsList
                                            data={
                                                recentlyViewedProduct
                                                    ?.collection_data[0]
                                                    .display_data
                                            }
                                            title={
                                                recentlyViewedProduct
                                                    ?.collection_data[0]
                                                    .title
                                            }
                                            short_description={
                                                recentlyViewedProduct
                                                    ?.collection_data[0]
                                                    .short_description
                                            }
                                            collections_id={
                                                recentlyViewedProduct
                                                    ?.collection_data[0].id
                                            }
                                        />
                                    )}

                                    {finishedCollection && <BottomIcons />}
                                    {/* {data.bottomIcons.map(icon => (
                            <BottomIcons
                                key={icon.id}
                                image={icon.collection_image}
                            />
                        ))} */}
                                </React.Fragment>
                            );
                        }}
                    />
                </React.Fragment>
            )}
        </View>
    );
};

const styles = StyleSheet.create({
    wrapperStyle: {},
    contentContainerStyle: {
        paddingBottom: heightToDp(3),
        paddingTop: size.HOME_HEADER_HIEGHT,
    },
});
export default Home;
