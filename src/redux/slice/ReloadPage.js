import {createSlice} from '@reduxjs/toolkit';

const initialState = {
    pages: {},
};
const ReloadPage = createSlice({
    name: 'ReloadPage',
    initialState,
    reducers: {
        initReloader(state) {
            state.pages = {};
        },
        setReloader(state, action) {
            state.pages = {...state.pages, ...action.payload};
        },
    },
});

export default ReloadPage.reducer;
export const {initReloader, setReloader} = ReloadPage.actions;
