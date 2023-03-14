/* eslint-disable react/no-multi-comp */
import 'react-native-gesture-handler';
import React from 'react';
import {NavigationContainer} from '@react-navigation/native';
import {createNativeStackNavigator} from '@react-navigation/native-stack';
import AuthenticationTabs from './AuthenticationTabs';
import {
    ProductDetail,
    Products,
    MyOrders,
    AddAddress,
    SelectAddress,
    OrderDetails,
    Payment,
    PaymentSuccessful,
    UserGeneralInfo,
    EditUserProfile,
    ChangePassword,
    Offers,
    SearchProducts,
    Slider,
    ForgetPaswword,
} from '@screens/index';
import Header from '@components/Header/Header';
import BottomTabs from './BottomTabs';
import {StyleSheet} from 'react-native';
import {navigationRef} from '@constants/refs';
import Brands from '@screens/Brands';
import {useLocalization} from 'src/utils/hooks/useLocalization';

const Stack = createNativeStackNavigator();
const MainStack = () => {
    // localization start
    const {t} = useLocalization();
    const screenName = 'MainStack';

    return (
        <NavigationContainer ref={navigationRef}>
            <Stack.Navigator
                screenOptions={{gestureEnabled: true}}
                initialRouteName="BottomTabs">
                <Stack.Group screenOptions={{animation: 'slide_from_bottom'}}>
                    <Stack.Screen
                        name="AuthenticationTabs"
                        component={AuthenticationTabs}
                        options={{
                            headerShown: false,
                        }}
                    />
                    <Stack.Screen
                        name="BottomTabs"
                        component={BottomTabs}
                        options={{headerShown: false}}
                    />
                    <Stack.Screen
                        name="Products"
                        component={Products}
                        options={{
                            headerShown: false,
                        }}
                    />
                    <Stack.Screen
                        name="Brands"
                        component={Brands}
                        options={{
                            headerShown: false,
                        }}
                    />
                    <Stack.Screen
                        name="PaymentSuccessful"
                        component={PaymentSuccessful}
                        options={{
                            headerShown: false,
                        }}
                    />
                </Stack.Group>
                <Stack.Group screenOptions={{animation: 'slide_from_right'}}>
                    <Stack.Screen
                        name="SelectAddress"
                        component={SelectAddress}
                        options={{
                            header: ({route}) => (
                                <Header
                                    title={
                                        route.params?.screenName === 'Payment'
                                            ? t(`${screenName}.selectAddress`)
                                            : t(`${screenName}.myAddress`)
                                    }
                                />
                            ),
                        }}
                    />
                    <Stack.Screen
                        name="AddAddress"
                        component={AddAddress}
                        options={{
                            header: ({route}) => (
                                <Header
                                    title={
                                        route.params?.editScreen === 'Update Address'
                                            ? t(`${screenName}.editAddress`)
                                            : t(`${screenName}.addAddress`)
                                    }
                                />
                            ),
                        }}
                    />
                    <Stack.Screen
                        name="ProductDetail"
                        component={ProductDetail}
                        options={{
                            headerShown: false,
                        }}
                    />
                    <Stack.Screen
                        name="Slider"
                        component={Slider}
                        options={{
                            headerShown: false,
                        }}
                    />
                    <Stack.Screen
                        name="SearchProducts"
                        component={SearchProducts}
                        options={{headerShown: false}}
                    />
                </Stack.Group>
                <Stack.Screen
                    name="MyOrders"
                    component={MyOrders}
                    options={{
                        header: () => <Header title={t(`${screenName}.myOrder`)} />,
                    }}
                />

                <Stack.Screen
                    name="OrderDetails"
                    component={OrderDetails}
                    options={{
                        header: () => <Header title={t(`${screenName}.orderDetails`)} />,
                    }}
                />
                <Stack.Screen
                    name="UserGeneralInfo"
                    component={UserGeneralInfo}
                    options={{
                        header: ({route}) => (
                            <Header
                                title={route.params?.heading ?? ''}
                                textContainerStyle={styles.textContainerStyle}
                                showHomeIcon={false}
                            />
                        ),
                    }}
                />
                <Stack.Screen
                    name="EditUserProfile"
                    component={EditUserProfile}
                    options={{
                        // header: () => <Header title="Edit User Profile" />,
                        headerShown: false,
                    }}
                />
                <Stack.Screen
                    name="ChangePassword"
                    component={ChangePassword}
                    options={{
                        header: () => <Header title={t(`${screenName}.changePassword`)} />,
                    }}
                />
                <Stack.Screen
                    name="ForgetPaswword"
                    component={ForgetPaswword}
                    options={{
                        header: () => (
                            <Header
                                title={t(`${screenName}.forgetPassword`)}
                                showHomeIcon={false}
                            />
                        ),
                    }}
                />
                <Stack.Group screenOptions={{animation: 'fade_from_bottom'}}>
                    <Stack.Screen
                        name="Offers"
                        component={Offers}
                        options={{
                            header: () => (
                                <Header
                                    title={t(`${screenName}.offers`)}
                                    textContainerStyle={styles.textContainerStyle}
                                />
                            ),
                        }}
                    />
                </Stack.Group>
                <Stack.Group screenOptions={{animation: 'fade_from_bottom'}}>
                    <Stack.Screen
                        name="Payment"
                        component={Payment}
                        options={{
                            header: () => (
                                <Header
                                    title={t(`${screenName}.previewConfirm`)}
                                    textContainerStyle={styles.textContainerStyle}
                                />
                            ),
                        }}
                    />
                </Stack.Group>
            </Stack.Navigator>
        </NavigationContainer>
    );
};
export default MainStack;
const styles = StyleSheet.create({
    textContainerStyle: {
        flexGrow: 1,
        flex: 0,
    },
});
