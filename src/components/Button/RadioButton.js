import {StyleSheet, View} from 'react-native';
import React, {useEffect} from 'react';
import {widthToDp} from '@constants/Responsive';
import colors from '@constants/colors';
import Animated, {
    useAnimatedStyle,
    useSharedValue,
    withTiming,
} from 'react-native-reanimated';
import PropTypes from 'prop-types';
const OUTER_CIRCLE_SIZE = widthToDp(5);
const INNER_CIRCLE_SIZE = widthToDp(3);
const RadioButton = ({selected = false}) => {
    const scale = useSharedValue(0);
    const rStyle = useAnimatedStyle(() => {
        return {
            transform: [{scale: scale.value}],
        };
    }, []);
    const animateButton = () => (scale.value = withTiming(selected ? 1 : 0));
    useEffect(() => {
        animateButton();
    }, [selected]);
    return (
        <View style={[styles.outercircle]}>
            <Animated.View style={[styles.innercircle, rStyle]} />
        </View>
    );
};
RadioButton.propTypes = {
    selected: PropTypes.bool,
};
export default RadioButton;

const styles = StyleSheet.create({
    outercircle: {
        width: OUTER_CIRCLE_SIZE,
        height: OUTER_CIRCLE_SIZE,
        borderRadius: OUTER_CIRCLE_SIZE / 2,
        borderWidth: 1,
        justifyContent: 'center',
        alignItems: 'center',
    },
    innercircle: {
        width: INNER_CIRCLE_SIZE,
        height: INNER_CIRCLE_SIZE,
        borderRadius: INNER_CIRCLE_SIZE / 2,
        backgroundColor: colors.black,
    },
});
