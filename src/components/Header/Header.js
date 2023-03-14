import {Pressable, StyleSheet, Text, View} from 'react-native';
import React, {memo} from 'react';
import colors from '@constants/colors';
import fonts from '@constants/fonts';
import PropTypes from 'prop-types';
import HomeIcon from '@assets/svg/HomeIcon';
import BackArrow from '@assets/svg/BackArrow';
import spacing from '@constants/spacing';
import {widthToDp} from '@constants/Responsive';
import {useNavigation} from '@react-navigation/native';
import size from '@constants/size';
import Search from '@assets/svg/Search';
import BagIcon from '@assets/svg/BagIcon';
import {getMyBagInfo} from '@redux/slice/MyBagSlice';
import {useSelector} from 'react-redux';

const HEADER_HEIGHT = widthToDp(15);
const android_ripple = {
    borderless: false,
    foreground: true,
    color: colors.black_ripple_color,
    radius: size.BUTTON_ICON_SIZE / 2,
};

const Header = ({
    title = '',
    showBackButton = true,
    showHomeIcon = true,
    showBagIcon = false,
    showSearchIcon = false,
    showItemCountText = false,
    rootContainerStyle = {},
    backIconContainerStyle = {},
    backBtnStyle = {},
    textContainerStyle = {},
    titleTextStyle = {},
    itemsCountTextStyle = {},
    rightIconContainerStyle = {},
    greyBtnWrapperStyle = {},
    itemsText = '',
    onSearchButton,
}) => {
    const myBagInfo = useSelector(getMyBagInfo);
    const bagCount =
        parseInt(myBagInfo?.total_cart_items) > 0
            ? parseInt(myBagInfo?.total_cart_items)
            : false;
    const navigation = useNavigation();
    const takeMeBack = () => navigation.goBack();
    const takeMeToHome = () =>
        navigation.navigate('BottomTabs', {screen: 'Home'});
    const takeMeToMyBag = () =>
        navigation.navigate('BottomTabs', {screen: 'MyBag'});
    const takeMeToSearch = () => navigation.navigate('SearchProducts');
    const iconSize = {width: '50%', height: '50%'};
    return (
        <View style={[styles.header, rootContainerStyle]}>
            <View style={[styles.backIconContainer, backIconContainerStyle]}>
                {showBackButton && (
                    <Pressable
                        onPress={takeMeBack}
                        style={[styles.btn, backBtnStyle]}
                        android_ripple={android_ripple}>
                        <BackArrow {...iconSize} />
                    </Pressable>
                )}
            </View>
            <View style={[styles.textContainer, textContainerStyle]}>
                <Text
                    style={[styles.titleText, titleTextStyle]}
                    numberOfLines={1}>
                    {title}
                </Text>
                {showItemCountText && (
                    <Text style={[styles.itemsCountText, itemsCountTextStyle]}>
                        {itemsText}
                    </Text>
                )}
            </View>
            <View style={[styles.rightIconContainer, rightIconContainerStyle]}>
                {showSearchIcon && (
                    <Pressable
                        onPress={
                            onSearchButton ? onSearchButton : takeMeToSearch
                        }
                        style={[styles.greyBtnWrapper, greyBtnWrapperStyle]}
                        android_ripple={android_ripple}>
                        <Search {...iconSize} />
                    </Pressable>
                )}
                {showBagIcon && (
                    <Pressable
                        onPress={takeMeToMyBag}
                        style={[styles.greyBtnWrapper, greyBtnWrapperStyle]}
                        android_ripple={android_ripple}>
                        <BagIcon {...iconSize} />
                        {!!bagCount && (
                            <View style={styles.countContainer}>
                                <Text
                                    style={styles.bagTotalText}
                                    numberOfLines={1}>
                                    {bagCount}
                                </Text>
                            </View>
                        )}
                    </Pressable>
                )}
                {showHomeIcon && (
                    <Pressable
                        style={[styles.greyBtnWrapper, greyBtnWrapperStyle]}
                        onPress={takeMeToHome}
                        android_ripple={android_ripple}>
                        <HomeIcon {...iconSize} />
                    </Pressable>
                )}
            </View>
        </View>
    );
};
export default memo(Header);
Header.propTypes = {
    title: PropTypes.string,
    showBackButton: PropTypes.bool,
    showHomeIcon: PropTypes.bool,
    showBagIcon: PropTypes.bool,
    showSearchIcon: PropTypes.bool,
    showItemCountText: PropTypes.bool,
    rootContainerStyle: PropTypes.object,
    backIconContainerStyle: PropTypes.object,
    backBtnStyle: PropTypes.object,
    textContainerStyle: PropTypes.object,
    titleTextStyle: PropTypes.object,
    itemsCountTextStyle: PropTypes.object,
    rightIconContainerStyle: PropTypes.object,
    greyBtnWrapperStyle: PropTypes.object,
    itemsText: PropTypes.string,
    onSearchButton: PropTypes.func,
};

const styles = StyleSheet.create({
    header: {
        flexDirection: 'row',
        alignItems: 'center',
        height: HEADER_HEIGHT,
        paddingHorizontal: spacing.SIDE_SPACING,
        backgroundColor: colors.white,
    },
    backIconContainer: {},
    textContainer: {
        flex: 1,
        alignItems: 'center',
    },
    rightIconContainer: {
        alignItems: 'flex-end',
        flexDirection: 'row',
        justifyContent: 'flex-end',
    },
    titleText: {
        ...fonts.quicksandBold16,
        color: colors.black,
    },
    btn: {
        height: size.BUTTON_ICON_SIZE,
        width: size.BUTTON_ICON_SIZE,
        justifyContent: 'center',
        alignItems: 'center',
        borderRadius: size.BUTTON_ICON_SIZE / 2,
    },
    greyBtnWrapper: {
        height: size.BUTTON_ICON_SIZE,
        width: size.BUTTON_ICON_SIZE,
        justifyContent: 'center',
        alignItems: 'center',
        borderRadius: size.BUTTON_ICON_SIZE / 2,
        backgroundColor: colors.platinum,
        marginLeft: widthToDp(3),
    },
    itemsCountText: {
        color: colors.black,
        ...fonts.quicksandRegular12,
    },
    countContainer: {
        width: size.MY_BAG_TOTAL_COUNT_CIRCLE,
        height: size.MY_BAG_TOTAL_COUNT_CIRCLE,
        borderRadius: size.MY_BAG_TOTAL_COUNT_CIRCLE / 2,
        backgroundColor: colors.black,
        position: 'absolute',
        right: -7,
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
