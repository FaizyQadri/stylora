import { StyleSheet, Text, TouchableWithoutFeedback, View } from 'react-native';
import React, { useEffect, useState } from 'react';
import { heightToDp, widthToDp } from '@constants/Responsive';
import colors from '@constants/colors';
import { BottomTabData } from '@constants/staticData';
import fonts from '@constants/fonts';
import { useNavigation } from '@react-navigation/native';
import size from '@constants/size';
import Animated, {
    useAnimatedStyle,
    useSharedValue,
    withTiming,
} from 'react-native-reanimated';
import { useNavigationState } from '@react-navigation/native';
import { useSelector } from 'react-redux';
import { getMyBagInfo } from '@redux/slice/MyBagSlice';
import { useAccessToken } from 'src/utils/hooks/useAccessToken';

const TAB_ICON_SIZE = widthToDp(6);
const BottomTabBar = () => {
    const myBagInfo = useSelector(getMyBagInfo);
    const token = useAccessToken();

    const routes = useNavigationState(state => state.routes);
    const [coordinates, setCoordinates] = useState({});
    const [activeTab, setActiveTab] = useState(BottomTabData[0].screenName);
    const translateX = useSharedValue(0);
    const navigation = useNavigation();
    const requestTabChange = screen => {
        if (!token && (screen === 'WishList' || screen === 'Settings')) {
            navigation.navigate('AuthenticationTabs', { screen: 'Login' });
            return;
        }
        navigation.navigate('BottomTabs', { screen });
    };
    const onLayout = (e, screen) => {
        const x = e.nativeEvent.layout.x;
        setCoordinates(pState => ({
            ...pState,
            [screen]: x,
        }));
    };

    const onNavigationStateChange = () => {
        for (let route of routes) {
            if (route.name === 'BottomTabs') {
                setActiveTab(
                    BottomTabData[route?.state?.index || 0].screenName,
                );
                break;
            }
        }
    };
    const slideToNextTab = () => {
        if (coordinates[activeTab] === undefined) return;
        translateX.value = withTiming(coordinates[activeTab]);
    };
    const rTabStyle = useAnimatedStyle(
        () => ({
            transform: [{ translateX: translateX.value }],
        }),
        [],
    );
    useEffect(() => {
        onNavigationStateChange();
    }, [routes]);
    useEffect(() => {
        slideToNextTab();
    }, [activeTab, coordinates]);

    return (
        <View style={styles.tabBar}>
            <View style={styles.tabContainer}>
                {BottomTabData.map((item, index) => {
                    const { Icon } = item;
                    const showIndicator = index === 0;
                    const bagCount =
                        item.screenName === 'MyBag' &&
                            parseInt(myBagInfo?.total_cart_items) > 0
                            ? parseInt(myBagInfo?.total_cart_items)
                            : false;
                    return (
                        <TouchableWithoutFeedback
                            onPress={() => requestTabChange(item.screenName)}
                            key={index}>
                            <View
                                style={styles.tabItem}
                                onLayout={e => onLayout(e, item.screenName)}>
                                <View>
                                    <Icon
                                        height={TAB_ICON_SIZE}
                                        width={TAB_ICON_SIZE}
                                        activeColor={
                                            activeTab === item.screenName
                                                ? colors.black
                                                : ''
                                        }
                                    />
                                    {!!bagCount && (
                                        <View style={styles.countContainer}>
                                            <Text
                                                style={styles.bagTotalText}
                                                numberOfLines={1} >
                                                {bagCount}
                                            </Text>
                                        </View>
                                    )}
                                </View>
                                <Text numberOfLines={1} style={styles.labelStyle}>
                                    {item.label}
                                </Text>
                                {showIndicator && (
                                    <Animated.View
                                        style={[styles.tabIndicator, rTabStyle]}
                                    />
                                )}
                            </View>
                        </TouchableWithoutFeedback>
                    );
                })}
            </View>
        </View>
    );
};

export default BottomTabBar;

const styles = StyleSheet.create({
    tabBar: {
        height: size.TAB_BAR_HEIGHT,
        width: '100%',
        backgroundColor: colors.white,
        shadowColor: '#000',
        shadowOffset: {
            width: 0,
            height: 6,
        },
        shadowOpacity: 0.37,
        shadowRadius: 7.49,
        elevation: 12,
    },
    tabContainer: {
        flexDirection: 'row',
        height: '100%',
    },
    tabItem: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        height: '100%',
        // borderWidth:1
    },
    labelStyle: {
        ...fonts.quicksandRegular12,
        color: colors.black,
        marginTop: heightToDp(0.5),

    },
    tabIndicator: {
        position: 'absolute',
        top: 0,
        width: '100%',
        borderTopWidth: 3,
        borderTopColor: colors.black,
        borderRadius: 1,
    },
    countContainer: {
        width: size.MY_BAG_TOTAL_COUNT_CIRCLE,
        height: size.MY_BAG_TOTAL_COUNT_CIRCLE,
        borderRadius: size.MY_BAG_TOTAL_COUNT_CIRCLE / 2,
        backgroundColor: colors.black,
        position: 'absolute',
        right: -10,
        top: -5,
        justifyContent: 'center',
        alignItems: 'center',
        shadowColor: '#000',
        shadowOffset: {
            width: 0,
            height: 2,
        },
        shadowOpacity: 0.25,
        shadowRadius: 3.84,

        elevation: 5,
    },
    bagTotalText: {
        color: colors.white,
        ...fonts.quicksandRegular12,
        includeFontPadding: false,
    },
});
