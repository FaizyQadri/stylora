import {StyleSheet, Text, TouchableOpacity} from 'react-native';
import React from 'react';
import fonts from '@constants/fonts';
import colors from '@constants/colors';
import BackArrow from '@assets/svg/BackArrow';
import {heightToDp, widthToDp} from '@constants/Responsive';
import spacing from '@constants/spacing';
import * as Animatable from 'react-native-animatable';
import PropTypes from 'prop-types';
const ARROW_ICON_SIZE = widthToDp(3);
const CONTAINER_PADDING = heightToDp(1);
// const config = Animatable.createAnimation({
//     animation: {
//         type: 'timing',
//         duration: 300,
//     },
//     values: {
//         width: { from: 100, to: 150 },
//         height: { from: 100, to: 150 },
//         translateY: { from: 0, to: 200 },
//     },

// });
const ListItem = ({index, sub_category_name, onSubCategoryClick}) => {
    return (
        <TouchableOpacity onPress={onSubCategoryClick}>
            <Animatable.View
                style={styles.rowcontainer}
                useNativeDriver
                duration={400}
                animation={'slideInRight'}
                delay={100 * index}>
                <Text style={styles.text}>{sub_category_name}</Text>
                <BackArrow
                    widthToDp={ARROW_ICON_SIZE}
                    height={ARROW_ICON_SIZE}
                    style={styles.backarrowStyle}
                />
            </Animatable.View>
        </TouchableOpacity>
    );
};
ListItem.propTypes = {
    index: PropTypes.number,
    sub_category_name: PropTypes.string,
    onSubCategoryClick: PropTypes.func,
};
export default ListItem;

const styles = StyleSheet.create({
    rowcontainer: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingVertical: CONTAINER_PADDING,
        paddingHorizontal: spacing.SIDE_SPACING,
        backgroundColor:colors.white,
        marginVertical:CONTAINER_PADDING
    },
    text: {
        ...fonts.quicksandRegular14,
        color: colors.black,
        flex: 1,
        marginRight: widthToDp(2),
    },
    backarrowStyle: {
        transform: [{rotate: '180deg'}],
    },
});
