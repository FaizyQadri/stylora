/* eslint-disable react/no-multi-comp */
import {StyleSheet, View} from 'react-native';
import React from 'react';
import SkeletonPlaceHolder from '@components/skeleton/SkeletonPlaceHolder';
import size from '@constants/size';
import {heightToDp} from '@constants/Responsive';
const CATEGORIES_AVATAR = Math.round(size.HOME_CATEGORIES_AVATAR);
const CATEGORIES_TEXT = size.HOME_CATEGORY_CARD_WIDTH / 2;
const HomeSkeleton = () => {
    const Categories = () => (
        <View style={styles.categoriesWrapper}>
            <SkeletonPlaceHolder
                width={CATEGORIES_AVATAR}
                height={CATEGORIES_AVATAR}
                borderRadius={CATEGORIES_AVATAR / 2}
            />
            <SkeletonPlaceHolder
                width={CATEGORIES_TEXT}
                height={CATEGORIES_TEXT - 20}
                borderRadius={5}
                marginTop={heightToDp(1)}
            />
        </View>
    );
    return (
        <View style={styles.root}>
            <View style={styles.rowContainer}>
                <Categories />
                <Categories />
                <Categories />
                <Categories />
                <Categories />
            </View>
        </View>
    );
};

export default HomeSkeleton;

const styles = StyleSheet.create({
    rowContainer: {
        flexDirection: 'row',
    },
    categoriesWrapper: {
        alignItems: 'center',
        width: size.HOME_CATEGORY_CARD_WIDTH,
        justifyContent: 'space-between',
    },
});
