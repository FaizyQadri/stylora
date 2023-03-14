import {createSlice} from '@reduxjs/toolkit';
const LoaderSlice = createSlice({
    name: 'LoaderSlice',
    initialState: {
        loaders: {},
    },
    reducers: {
        setLoader(state, action) {
            state.loaders = {...state.loaders, ...action.payload};
        },
    },
});
export default LoaderSlice.reducer;
const {setLoader} = LoaderSlice.actions;
const getLoader = state => state.LoaderSlice.loaders;
export {getLoader, setLoader};
