import React from 'react';
import { View, StyleSheet } from 'react-native';
import { createMaterialTopTabNavigator } from '@react-navigation/material-top-tabs';
import colors from '@constants/colors';
import Login from '@screens/Login';
import JoinUs from '@screens/JoinUs';
import fonts from '@constants/fonts';
import YaduzLogo from '@assets/svg/YaduzLogo';
import commonStyle from '@styles/commonStyle';
import spacing from '@constants/spacing';
import { heightToDp, widthToDp } from '@constants/Responsive';

const Tab = createMaterialTopTabNavigator();
const LOGO_HEIGHT = Math.round(heightToDp(5.5));
const LOGO_WIDTH = Math.round(widthToDp(38.5));

export default function AuthenticationTabs() {
    return (
        <View style={[commonStyle.root]}>
            <YaduzLogo style={[styles.logo]} height={LOGO_HEIGHT} width={LOGO_WIDTH} />
            <View style={[styles.main]}>
                <Tab.Navigator
                    screenOptions={{
                        tabBarActiveTintColor: colors.grey,
                        tabBarIndicatorStyle: { backgroundColor: colors.grey },
                        tabBarIndicatorContainerStyle: { shadowOpacity: 0 },
                    }}>
                    <Tab.Screen
                        name="Login"
                        component={Login}
                        options={{
                            title: 'Log in',
                            tabBarLabelStyle: {
                                ...fonts.quicksandMedium14,
                                textTransform: 'none',
                            },
                        }}
                    />
                    <Tab.Screen
                        name="JoinUs"
                        component={JoinUs}
                        options={{
                            title: 'Join Us',
                            tabBarLabelStyle: {
                                ...fonts.quicksandMedium14,
                                textTransform: 'none',
                            },
                        }}
                    />
                </Tab.Navigator>
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    main: {
        flexGrow: 1,
        paddingHorizontal: spacing.SIDE_SPACING,
        backgroundColor: colors.white,
        justifyContent: 'space-between',
        flexDirection: 'column',
    },
    logo: {
        alignSelf: 'center',
        marginVertical: heightToDp(5.0),
    },
});
