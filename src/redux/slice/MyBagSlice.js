import {createSlice} from '@reduxjs/toolkit';
const MyBagSlice = createSlice({
    name: 'MyBagSlice',
    initialState: {
        myBagInfo: {},
    },
    reducers: {
        setMyBagInfo(state, action) {
            state.myBagInfo = action.payload.myBagInfo;
        },
        initMyBagInfo(state) {
            state.myBagInfo = {};
        },
    },
});
export default MyBagSlice.reducer;
const getMyBagInfo = state => state.MyBagSlice.myBagInfo;
const {setMyBagInfo, initMyBagInfo} = MyBagSlice.actions;
export {setMyBagInfo, initMyBagInfo, getMyBagInfo};
