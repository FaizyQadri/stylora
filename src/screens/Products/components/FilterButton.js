import {StyleSheet, Text, View, TouchableOpacity} from 'react-native';
import React from 'react';
import fonts from '@constants/fonts';
import colors from '@constants/colors';
import PropTypes from 'prop-types';
import {widthToDp} from '@constants/Responsive';
import size from '@constants/size';
const CIRCLE_SIZE = widthToDp(6.5);
const ICON_SIZE = widthToDp(3);
const FilterButton = ({
    title = '',
    Icon,
    containerStyle,
    textStyle,
    showSeparator = false,
    onPress,
    filterEnabled = false,
}) => {
    return (
        <TouchableOpacity
            style={[styles.container, containerStyle]}
            onPress={onPress}>
            <View style={styles.circleWrapper}>
                <Icon width={ICON_SIZE} height={ICON_SIZE} />
            </View>
            <Text style={[styles.filterTitle, textStyle]}>{title}</Text>
            {!!filterEnabled && <View style={styles.filterIndicatorStyle} />}
            {!!showSeparator && <View style={styles.vSeparator} />}
        </TouchableOpacity>
    );
};

export default FilterButton;
FilterButton.propTypes = {
    title: PropTypes.string,
    Icon: PropTypes.elementType,
    containerStyle: PropTypes.array,
    textStyle: PropTypes.object,
    showSeparator: PropTypes.bool,
    onPress: PropTypes.func,
    filterEnabled: PropTypes.bool,
};

const styles = StyleSheet.create({
    container: {
        flexDirection: 'row',
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
    },
    filterTitle: {
        ...fonts.quicksandMedium14,
        color: colors.black,
    },
    circleWrapper: {
        height: CIRCLE_SIZE,
        width: CIRCLE_SIZE,
        borderRadius: CIRCLE_SIZE / 2,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: colors.white,
        marginRight: widthToDp(3),
    },
    vSeparator: {
        position: 'absolute',
        height: '55%',
        width: 1,
        backgroundColor: colors.grey,
        right: 0,
        opacity: 0.2,
    },
    filterIndicatorStyle: {
        width: size.FILTER_INDICATOR_DOT_SIZE,
        height: size.FILTER_INDICATOR_DOT_SIZE,
        backgroundColor: colors.red,
        borderRadius: size.FILTER_INDICATOR_DOT_SIZE / 2,
        marginHorizontal: widthToDp(2),
    },
});
