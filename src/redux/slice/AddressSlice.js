import {createSlice} from '@reduxjs/toolkit';

const AddressSlice = createSlice({
    name: 'AddressSlice',
    initialState: {
        selectedAddress: {},
    },
    reducers: {
        setSelectedAddress: (state, action) => {
            // console.log(action.payload, 'setSelectedAddress redux');
            state.selectedAddress = action.payload;
        },
        initSelectedAddress: state => {
            state.selectedAddress = {};
        },
    },
});

const getSelectedAddress = state => state.AddressSlice.selectedAddress;
const {setSelectedAddress, initSelectedAddress} = AddressSlice.actions;

export default AddressSlice.reducer;
export {getSelectedAddress, setSelectedAddress, initSelectedAddress};
