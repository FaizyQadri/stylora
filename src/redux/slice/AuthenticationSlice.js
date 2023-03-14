import {createSlice} from '@reduxjs/toolkit';
const AuthenticationSlice = createSlice({
    name: 'AuthenticationSlice',
    initialState: {
        userInfo: {},
        cart_session_id: '',
    },
    reducers: {
        setUserInfo(state, action) {
            state.userInfo = action.payload.userInfo;
        },
        initUserInfo(state) {
            state.userInfo = {};
        },
        setCartSessionId(state, action) {
            state.cart_session_id = action.payload.cart_session_id;
        },
        initCartSessionId(state) {
            state.cart_session_id = '';
        },
    },
});
const getUserInfo = state => state.AuthenticationSlice.userInfo;
const getCartSessionId = state => state.AuthenticationSlice.cart_session_id;
export default AuthenticationSlice.reducer;
const {setUserInfo, initUserInfo, setCartSessionId, initCartSessionId} =
    AuthenticationSlice.actions;
export {
    setUserInfo,
    initUserInfo,
    getUserInfo,
    setCartSessionId,
    getCartSessionId,
    initCartSessionId,
};
