import colors from '@constants/colors';
import fonts from '@constants/fonts';
import {heightToDp} from '@constants/Responsive';
import size from '@constants/size';
import React, {memo} from 'react';
import {TouchableOpacity, StyleSheet, Text} from 'react-native';
import PropTypes from 'prop-types';
import FastImage from 'react-native-fast-image';
import commonStyle from '@styles/commonStyle';
import {checkPlatform} from 'src/helpers/utility';

const CATEGORY_ICON_SIZE = Math.round(size.HOME_CATEGORIES_AVATAR);

const HomeCategoriesCard = ({category_name, category_image, onCategories}) => {
    return (
        <TouchableOpacity
            style={[styles.wrapper, commonStyle.elevatedContainer]}
            onPress={onCategories}>
            <FastImage
                style={styles.categoryIcon}
                source={{uri: category_image}}
                resizeMode={checkPlatform(
                    FastImage.resizeMode.stretch,
                    FastImage.resizeMode.center,
                )}
            />
            <Text
                style={styles.categoryText}
                numberOfLines={1}
                ellipsizeMode={'tail'}>
                {category_name}
            </Text>
        </TouchableOpacity>
    );
};

const styles = StyleSheet.create({
    wrapper: {
        alignItems: 'center',
        width: size.HOME_CATEGORY_CARD_WIDTH,
        justifyContent: 'space-between',
    },
    categoryIcon: {
        width: CATEGORY_ICON_SIZE,
        height: CATEGORY_ICON_SIZE,
        borderRadius: CATEGORY_ICON_SIZE / 2,
        overflow: 'hidden',
    },
    categoryText: {
        ...fonts.quicksandMedium12,
        color: colors.black,
        marginTop: heightToDp(1),
    },
});
HomeCategoriesCard.propTypes = {
    category_name: PropTypes.string,
    category_image: PropTypes.string,
    onCategories: PropTypes.func,
};
export default memo(HomeCategoriesCard);
