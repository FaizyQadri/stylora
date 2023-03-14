import {View} from 'react-native';
import React, {useEffect, useRef, useState} from 'react';
import Header from '@components/Header/Header';
import {SUCCESS_CODE} from '@api/StatusCodes';
import HomeServices from '@services/HomeServices';
import {useCancelToken} from 'src/utils/hooks/useCancelToken';
import AllBrandsList from './components/AllBrandsList';
import commonStyle from '@styles/commonStyle';
import {useLoader} from 'src/utils/hooks/useLoader';
import Loader from '@components/Animation/Loader';
import CustomInput from '@components/TextInput/CustomInput';
import {useLocalization} from 'src/utils/hooks/useLocalization';

const Brands = () => {
    const {t} = useLocalization();
    const screenName = 'Brands';

    const [brandsLoader, setBrandsLoader] = useLoader('all_brands');
    const source = useCancelToken();
    const page = useRef(1);
    const [brands, setBrands] = useState([]);
    const [finished, setFinished] = useState(true);
    const [brandSearch, setBrandSearch] = useState(false);
    const [search, setSearch] = useState('');
    const showLoader =
    (brandsLoader && brands.length < 1) ||
    (brandsLoader && brandSearch && page.current === 1);

    const onSearchBrand = () => {
        setBrandSearch(true);
    };

    const fetchBrands = async page => {
        setBrandsLoader(true);
        try {
            // eslint-disable-next-line no-undef
            const formdata = new FormData();
            formdata.append('country_id', '1');
            formdata.append('limit', '10');
            formdata.append('page_no', page);
            formdata.append('search', search);
            // console.log(formdata);
            const response = await HomeServices.brand_listing(formdata, source);
            if (response.data.success === SUCCESS_CODE) {
                setFinished(false);
                setBrands(prevState =>
                    page === 1
                        ? response.data.data.result
                        : prevState.concat(response.data.data.result),
                );
            } else {
                if (page === 1) {
                    setBrands([]);
                }
                setFinished(true);
            }
        } catch (error) {
            if (page === 1) {
                setBrands([]);
            }
            setFinished(true);
            console.log(error, 'error from fetchbrands');
        }
        setBrandsLoader(false);
    };

    const onEndReached = () => {
        if (!finished) {
            page.current += 1;
            fetchBrands(page.current);
        }
    };

    const onRefresh = () =>{
        onMounted();
    };

    const onMounted = () => {
        page.current = 1;
        fetchBrands(page.current);
    };

    const onChangeText = (_, text) => setSearch(text);
    useEffect(() => {
        const delayDebounce = setTimeout(() => onMounted(), 500);
        return () => clearTimeout(delayDebounce);
    }, [search]);
    return (
        <View style={[commonStyle.root]}>
            <Header
                title={t(`${screenName}.brands`)}
                showHomeIcon={false}
                showSearchIcon={true}
                onSearchButton={onSearchBrand}
            />
            {showLoader ? (
                <Loader />
            ) : (
                <React.Fragment>
                    {brandSearch && (
                        <View style={{marginHorizontal: 20}}>
                            <CustomInput
                                placeholder={t(`${screenName}.serachByBrand`)}
                                value={search}
                                onChangeText={onChangeText}
                            />
                        </View>
                    )}
                    <AllBrandsList
                        data={brands}
                        finished={finished}
                        onEndReached={onEndReached}
                        onRefresh={onRefresh}
                        showLoader={showLoader}
                    />
                </React.Fragment>
            )}
        </View>
    );
};

export default Brands;
