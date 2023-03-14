import makeNetworkRequest from '@api/makeNetworkRequest';
import urls from '@constants/urls';

const ProductServices = {
    product_list: function (formdata, source) {
        return makeNetworkRequest(source).post(urls.productList, formdata);
    },
    product_detail: function (formdata, source) {
        return makeNetworkRequest(source).post(urls.productDetail, formdata);
    },
    add_to_cart: function (formdata, source, cart_session_id) {
        return makeNetworkRequest(source).post(urls.addToCart, formdata, {
            headers: {
                cart_session_id,
                'cart-added-from': 'mobile',
            },
            transformRequest: (formdata, headers) => {
                if (!cart_session_id) delete headers['cart_session_id'];
                return formdata;
            },
        });
    },
    cart_update: function (formdata, source, cart_session_id) {
        return makeNetworkRequest(source).post(urls.updateCart, formdata, {
            headers: {
                cart_session_id,
                'cart-added-from': 'mobile',
            },
            transformRequest: (formdata, headers) => {
                if (!cart_session_id) delete headers['cart_session_id'];
                return formdata;
            },
        });
    },
    cart_list: function (formdata, source) {
        return makeNetworkRequest(source).post(urls.cartListing, formdata, {
            headers: {
                cart_session_id: '',
                'cart-added-from': 'mobile',
            },
            transformRequest: (formdata, headers) => {
                const deleteCart = true;
                if (deleteCart) delete headers['cart_session_id'];
                return formdata;
            },
        });
    },
    delete_from_cart: function (formdata, source, cart_session_id) {
        return makeNetworkRequest(source).post(
            urls.deleteCartProduct,
            formdata,
            {
                headers: {
                    cart_session_id,
                    'cart-added-from': 'mobile',
                },
                transformRequest: (formdata, headers) => {
                    if (!cart_session_id) delete headers['cart_session_id'];
                    return formdata;
                },
            },
        );
    },
    wish_list: function (formdata, source) {
        return makeNetworkRequest(source).post(urls.wishListing, formdata);
    },
    add_to_wishlist: function (formdata, source) {
        return makeNetworkRequest(source).post(urls.addToWishlist, formdata, {
            headers: {
                'wishlist-added-from': 'mobile',
            },
        });
    },
    remove_from_wishlist: function (formdata, source) {
        return makeNetworkRequest(source).post(
            urls.removeFromWishlist,
            formdata,
            {
                headers: {
                    'wishlist-added-from': 'mobile',
                },
            },
        );
    },
    get_sort_by: function (formdata, source) {
        return makeNetworkRequest(source).post(urls.getSortBy, formdata);
    },
    get_filter: function (formdata, source) {
        return makeNetworkRequest(source).post(urls.getfilter, formdata);
    },
};

export default ProductServices;
