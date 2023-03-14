import {createSlice} from '@reduxjs/toolkit';
const defaultViewedProduct = {
    collection_data: [
        {
            display_data: [],
            title: 'Recently Viewed',
            short_description: 'Don\'t think twice bag it.',
            id: 'recent',
        },
    ],
    type: 'product',
};

const DEFAULT_PRODUCT_LIMIT = 10;

const HomeSlice = createSlice({
    name: 'HomeSlice',
    initialState: {
        recentlyViewedProduct: {...defaultViewedProduct},
    },
    reducers: {
        updateRecentlyViewedProduct: (state, action) => {
            const targetIndex =
                state.recentlyViewedProduct.collection_data[0].display_data.findIndex(
                    item => item?.id === action.payload.id,
                );
            const len =
                state.recentlyViewedProduct.collection_data[0].display_data
                    .length;
            if (len === DEFAULT_PRODUCT_LIMIT) {
                if (targetIndex === -1) {
                    state.recentlyViewedProduct.collection_data[0].display_data.pop();
                    state.recentlyViewedProduct.collection_data[0].display_data.unshift(
                        action.payload,
                    );
                } else {
                    state.recentlyViewedProduct.collection_data[0].display_data.splice(
                        targetIndex,
                        1,
                    );
                    state.recentlyViewedProduct.collection_data[0].display_data.unshift(
                        action.payload,
                    );
                }
            } else {
                if (targetIndex === -1) {
                    state.recentlyViewedProduct.collection_data[0].display_data.push(
                        action.payload,
                    );
                } else {
                    state.recentlyViewedProduct.collection_data[0].display_data.splice(
                        targetIndex,
                        1,
                    );
                    state.recentlyViewedProduct.collection_data[0].display_data.unshift(
                        action.payload,
                    );
                }
            }
        },
        initRecentlyViewedProducts(state) {
            state.recentlyViewedProduct = {...defaultViewedProduct};
        },
        setRecentlyViewedProduct: (state, action) => {
            state.recentlyViewedProduct = action.payload;
        },
    },
});
export default HomeSlice.reducer;
const getRecentlyViewed = state => state.HomeSlice.recentlyViewedProduct;
const {
    setRecentlyViewedProduct,
    initRecentlyViewedProducts,
    updateRecentlyViewedProduct,
} = HomeSlice.actions;
export {
    getRecentlyViewed,
    setRecentlyViewedProduct,
    updateRecentlyViewedProduct,
    initRecentlyViewedProducts,
};
