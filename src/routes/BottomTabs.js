/* eslint-disable react/no-multi-comp */
import {BackHandler} from 'react-native';
import React, {useEffect, useState} from 'react';
import {createBottomTabNavigator} from '@react-navigation/bottom-tabs';
import {Home, Categories, Settings, MyBag, WishList} from '@screens/index';
import BottomTabBar from '@components/Tabs/BottomTabBar';
import Header from '@components/Header/Header';
import {BottomSheetModalProvider} from '@gorhom/bottom-sheet';
import {showToast} from 'src/helpers/utility';
import Toast from 'react-native-simple-toast';
import {useIsFocused} from '@react-navigation/native';

const Tab = createBottomTabNavigator();
const MAX_DIFF = 3;
const duration = Toast.LONG;
const BottomTabs = () => {
    const isFocused = useIsFocused();
    const message = 'Press again to exit';
    const [storedTime, setStoredTime] = useState('');
    const onBackButton = () => {
        if (!isFocused) return false;
        if (!storedTime) {
            showToast(message, duration);
            setStoredTime(new Date().getTime());
            return true;
        }
        const currentTime = new Date().getTime();
        const difference = parseInt((currentTime - storedTime) / 1000);
        if (difference > MAX_DIFF) {
            showToast(message, duration);
        } else {
            BackHandler.exitApp();
            return false;
        }
        setStoredTime(new Date().getTime());
        return true;
    };
    useEffect(() => {
        const unsubscribe = BackHandler.addEventListener(
            'hardwareBackPress',
            onBackButton,
        );

        return () => {
            unsubscribe.remove();
        };
    }, [storedTime,isFocused]);

    return (
        <BottomSheetModalProvider>
            <Tab.Navigator
                tabBar={props => <BottomTabBar {...props} />}
                screenOptions={{headerShown: false,}}
                backBehavior="none">
                <Tab.Screen name="Home" component={Home} />
                <Tab.Screen
                    name="Categories"
                    component={Categories}
                    options={{
                        header: () => (
                            <Header
                                title="Categories"
                                showBackButton={false}
                                showHomeIcon={false}
                            />
                        ),
                        headerShown: true,
                    }}
                />
                <Tab.Screen
                    name="WishList"
                    component={WishList}
                    options={{
                        headerShown: false,
                    }}
                />
                <Tab.Screen name="MyBag" component={MyBag} />
                <Tab.Screen name="Settings" component={Settings} />
            </Tab.Navigator>
        </BottomSheetModalProvider>
    );
};

export default BottomTabs;
