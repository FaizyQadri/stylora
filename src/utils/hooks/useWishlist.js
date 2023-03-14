import {SUCCESS_CODE} from '@api/StatusCodes';
import ProductServices from '@services/ProductServices';
import {useCancelToken} from './useCancelToken';

const useWishlist = () => {
    const source = useCancelToken();

    /**
     * @method addToWishList
     * function adds the product in wishlist on server
     */
    const addToWishList = async productId => {
        try {
            // eslint-disable-next-line no-undef
            const formdata = new FormData();
            // eslint-disable-next-line react/prop-types
            formdata.append('product_id', productId);
            formdata.append('country_id', '1');
            const response = await ProductServices.add_to_wishlist(
                formdata,
                source,
            );
            if (response.data.success === SUCCESS_CODE) {
                return Promise.resolve(response);
            } else {
                return Promise.reject(response);
            }
        } catch (error) {
            console.log(error, 'error from onAddToWishList');
            return Promise.reject(error);
        }
    };

    /**
     * @method removeFromWishList
     * function remove's the product from wishlist on server
     */
    const removeFromWishList = async productId => {
        try {
            // eslint-disable-next-line no-undef
            const formdata = new FormData();
            // eslint-disable-next-line react/prop-types
            formdata.append('product_id', productId);
            formdata.append('country_id', '1');
            const response = await ProductServices.remove_from_wishlist(
                formdata,
                source,
            );
            if (response.data.success === SUCCESS_CODE) {
                return Promise.resolve(response);
            } else {
                return Promise.reject(response);
            }
        } catch (error) {
            Promise.reject(error);
            console.log(error, 'error from removeFromWishList');
        }
    };

    return {addToWishList, removeFromWishList};
};
export {useWishlist};
