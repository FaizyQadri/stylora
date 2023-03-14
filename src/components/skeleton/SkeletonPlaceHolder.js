import {StyleSheet, View} from 'react-native';
import React, {useEffect} from 'react';
import colors from '@constants/colors';
import LinearGradient from 'react-native-linear-gradient';
import Animated, {
    Easing,
    useAnimatedStyle,
    useSharedValue,
    withRepeat,
    withTiming,
} from 'react-native-reanimated';
import PropTypes from 'prop-types';
const AnimatedLinearGradient = Animated.createAnimatedComponent(LinearGradient);
const SkeletonPlaceHolder = ({
    containerStyle,
    height = 0,
    width = 0,
    borderRadius = 0,
    marginTop,
    marginBottom,
    marginHorizontal,
    marginVertical,
    shineColors = [
        'rgba(255,255,255, 0)',
        'rgba(255,255,255, 1)',
        'rgba(255,255,255, 0)',
    ],
}) => {
    const translateX = useSharedValue(-width);
    const rStyle = useAnimatedStyle(() => {
        return {
            transform: [{translateX: translateX.value}],
        };
    }, []);

    useEffect(() => {
        translateX.value = withRepeat(
            withTiming(width, {duration: 800, easing: Easing.cubic}),
            -1,
            false,
        );
    }, []);
    return (
        <View
            style={[
                styles.wrapperBg,
                {
                    height,
                    width,
                    borderRadius,
                    marginTop,
                    marginBottom,
                    marginHorizontal,
                    marginVertical,
                },
                containerStyle,
            ]}>
            <AnimatedLinearGradient
                colors={shineColors}
                style={[styles.linearGradient, rStyle]}
            />
        </View>
    );
};
SkeletonPlaceHolder.propTypes = {
    containerStyle: PropTypes.object,
    colors: PropTypes.array,
    height: PropTypes.number,
    width: PropTypes.number,
    borderRadius: PropTypes.number,
    marginTop: PropTypes.number,
    marginBottom: PropTypes.number,
    marginHorizontal: PropTypes.number,
    marginVertical: PropTypes.number,
    shineColors: PropTypes.array,
};
export default SkeletonPlaceHolder;

const styles = StyleSheet.create({
    container: {
        flex: 1,
        borderWidth: 1,
        backgroundColor: colors.white,
        justifyContent: 'center',
        alignItems: 'center',
    },
    wrapperBg: {
        backgroundColor: colors.seaShell,
        overflow: 'hidden',
        elevation: 0.1,
    },
    linearGradient: {
        ...StyleSheet.absoluteFill,
    },
});
