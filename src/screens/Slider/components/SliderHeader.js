import {StyleSheet, TouchableOpacity} from 'react-native';
import React from 'react';
import XIcon from '@assets/svg/XIcon';
import spacing from '@constants/spacing';
import {heightToDp, widthToDp} from '@constants/Responsive';
import {useNavigation} from '@react-navigation/native';
const ICON_SIZE = widthToDp(8);
const SliderHeader = () => {
    const navigation = useNavigation();
    const onClick = () => navigation.goBack();
    return (
        <TouchableOpacity style={styles.container} onPress={onClick}>
            <XIcon width={ICON_SIZE} height={ICON_SIZE} />
        </TouchableOpacity>
    );
};

export default SliderHeader;

const styles = StyleSheet.create({
    container: {
        marginHorizontal: spacing.SIDE_SPACING,
        alignItems: 'flex-end',
        marginTop:heightToDp(2)
    },
});
