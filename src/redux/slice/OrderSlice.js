import {createSlice} from '@reduxjs/toolkit';
const OrderSlice = createSlice({
    name: 'OrderSlice',
    initialState: {
        appliedCoupon: {},
    },
    reducers: {
        setAppliedCoupon(state, action) {
            state.appliedCoupon = action.payload.appliedCoupon;
        },
        initAppliedCoupon(state) {
            state.appliedCoupon = {};
        },
    },
});
export default OrderSlice.reducer;
const getAppliedCoupon = state => state.OrderSlice.appliedCoupon;
const {setAppliedCoupon, initAppliedCoupon} = OrderSlice.actions;
export {setAppliedCoupon, initAppliedCoupon, getAppliedCoupon};
