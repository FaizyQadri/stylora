import {combineReducers, configureStore} from '@reduxjs/toolkit';
import RDXFlipper from 'redux-flipper';
import AuthenticationSlice from '@redux/slice/AuthenticationSlice';
import LoaderSlice from '@redux/slice/LoaderSlice';
import ReloadPage from './slice/ReloadPage';
import OrderSlice from './slice/OrderSlice';
import MyBagSlice from './slice/MyBagSlice';
import AddressSlice from './slice/AddressSlice';
import HomeSlice from './slice/HomeSlice';
const reducer = combineReducers({
    AuthenticationSlice,
    LoaderSlice,
    ReloadPage,
    OrderSlice,
    MyBagSlice,
    AddressSlice,
    HomeSlice,
});
const middlewares = [];
// eslint-disable-next-line no-undef
if (__DEV__) {
    middlewares.push(RDXFlipper());
}

const store = configureStore({
    reducer,
    middleware: gdm => gdm().concat(middlewares),
    // preloadedState:,
});
export {store};
