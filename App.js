import 'react-native-gesture-handler';
import React from 'react';
import AppEntry from '@src/AppEntry';
import {Provider} from 'react-redux';
import {store} from '@redux/store';

export default function App() {
    return (
        <Provider store={store}>
            <AppEntry />
        </Provider>
    );
}
