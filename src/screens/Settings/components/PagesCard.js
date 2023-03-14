import {StyleSheet, Text, TouchableOpacity, View} from 'react-native';
import React from 'react';
import fonts from '@constants/fonts';
import colors from '@constants/colors';
import {heightToDp} from '@constants/Responsive';
import DropDownArrow from '@assets/svg/DropDownArrow';
import PropTypes from 'prop-types';

const PagesCard = ({title, onPress = () => null}) => {
    return (
        <TouchableOpacity style={styles.container} onPress={onPress}>
            <Text style={styles.labelStyle}>{title}</Text>
            <DropDownArrow style={styles.icon} />
            <View style={styles.bottomLine} />
        </TouchableOpacity>
    );
};
PagesCard.propTypes = {
    title: PropTypes.string,
    onPress: PropTypes.func,
};
export default PagesCard;

const styles = StyleSheet.create({
    container: {
        paddingVertical: heightToDp(3),
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
    },
    labelStyle: {
        ...fonts.quicksandRegular14,
        color: colors.black,
    },
    icon: {
        transform: [{rotate: '-90deg'}],
    },
    bottomLine: {
        position: 'absolute',
        width: '100%',
        height: heightToDp(0.2),
        backgroundColor: colors.platinum,
        bottom: 0,
        opacity: 0.2,
    },
});
