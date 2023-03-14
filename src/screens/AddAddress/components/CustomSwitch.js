import {StyleSheet, Text, View, Switch} from 'react-native';
import React from 'react';
import colors from '@constants/colors';
import fonts from '@constants/fonts';
import spacing from '@constants/spacing';
import PropTypes from 'prop-types';

export default function CustomSwitch({
    isEnabled = false,
    toggleSwitch = () => null,
    text = '',
    customStyles,
    ...props
}) {
    return (
        <View style={[styles.root,customStyles]}>
            <Switch
                trackColor={{false: colors.grey, true: colors.black}}
                thumbColor={isEnabled ? colors.white : colors.black}
                ios_backgroundColor={colors.white}
                onValueChange={toggleSwitch}
                value={isEnabled}
                {...props}
            />
            <Text style={styles.defaultText}>{text}</Text>
        </View>
    );
}

CustomSwitch.propTypes = {
    isEnabled: PropTypes.bool,
    toggleSwitch: PropTypes.func,
    text: PropTypes.string,
    customStyles: PropTypes.object,
};

const styles = StyleSheet.create({
    root: {
        flexDirection: 'row',
        justifyContent: 'flex-start',
        alignItems: 'center',
    },
    defaultText: {
        color: colors.black,
        ...fonts.quicksandRegular14,
        paddingHorizontal: spacing.SIDE_SPACING,
    },
});
