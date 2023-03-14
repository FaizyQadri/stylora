import makeNetworkRequest from '@api/makeNetworkRequest';
import urls from '@constants/urls';
// import { useAccessToken } from 'src/utils/hooks/useAccessToken'; 

const HomeServices = {
    super_category_listing: function (formdata, source) {
        return makeNetworkRequest(source).post(urls.superCatgoryList, formdata);
    },
    brand_listing: function (formdata, source) {
        return makeNetworkRequest(source).post(urls.brandList, formdata);
    },
    banners_list: function (formdata, source) {
        return makeNetworkRequest(source).post(urls.bannersList, formdata);
    },
    category_list: function (formdata, source) {
        return makeNetworkRequest(source).post(urls.categoryList, formdata);
    },
    collection_list: function (formdata, source) {
        return makeNetworkRequest(source).post(urls.collectionList, formdata);
    },
    product_list: function (formdata, source) {
        return makeNetworkRequest(source).post(urls.productList, formdata);
    },
   
    sub_category_list: function (formdata, source) {
        return makeNetworkRequest(source).post(urls.subCatgoryList, formdata);
    },
    
};

export default HomeServices;
