import {StyleSheet, TouchableWithoutFeedback, View} from 'react-native';
import React, {memo} from 'react';
import colors from '@constants/colors';
import Logo from './Logo';
import SearchBar from '@components/Header/SearchBar';
import PropTypes from 'prop-types';
import Animated, {Extrapolate} from 'react-native-reanimated';
import size from '@constants/size';
import {useNavigation} from '@react-navigation/native';
import { useLocalization } from 'src/utils/hooks/useLocalization';

// eslint-disable-next-line no-unused-vars
const HomeHeader = ({scrollY, loader = false}) => {
    // localization start
    const {t} = useLocalization();
    const screenName = 'Home';

    const navigation = useNavigation();
    const diffClampNode = Animated.diffClamp(
        scrollY,
        0,
        size.HOME_HEADER_HIEGHT,
    );
    const translateY = Animated.interpolateNode(diffClampNode, {
        inputRange: [0, size.HOME_HEADER_HIEGHT],
        outputRange: [0, -size.HOME_HEADER_HIEGHT],
        extrapolate: Extrapolate.CLAMP,
    });

    const takeMetoSearchPage = () => navigation.navigate('SearchProducts');

    return (
        <Animated.View
            style={[
                styles.logoWrapper,
                animatedHeaderStyle(translateY).headerContainer,
            ]}>
            <Logo />
            <TouchableWithoutFeedback onPress={takeMetoSearchPage}>
                <View>
                    <SearchBar
                        editable={false}
                        placeholder={t(`${screenName}.searchPlaceHolder`)}
                    />
                </View>
            </TouchableWithoutFeedback>
        </Animated.View>
    );
};
HomeHeader.propTypes = {
    scrollY: PropTypes.object,
    loader: PropTypes.bool,
};

export default memo(
    HomeHeader,
    (prevProps, nexProps) => prevProps.loader === nexProps.loader,
);

const styles = StyleSheet.create({
    logoWrapper: {
        justifyContent: 'space-around',
        height: size.HOME_HEADER_HIEGHT,
        position: 'absolute',
        top: 0,
        left: 0,
        right: 0,
        width: '100%',
        backgroundColor: colors.white,
        zIndex: 1,
        borderWidth: 0,
        borderColor: 'transparent',
    },
});

const animatedHeaderStyle = translateY =>
    StyleSheet.create({
        headerContainer: {
            transform: [{translateY}],
        },
    });
