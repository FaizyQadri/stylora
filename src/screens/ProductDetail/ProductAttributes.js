import {FlatList, StyleSheet, Text, View} from 'react-native';
import React from 'react';
import PropTypes from 'prop-types';
import fonts from '@constants/fonts';
import colors from '@constants/colors';
import spacing from '@constants/spacing';
import {heightToDp, widthToDp} from '@constants/Responsive';
import {useLocalization} from 'src/utils/hooks/useLocalization';
const COLOR_CIRCLE_SIZE = widthToDp(3);
const ProductAttributes = ({attributes}) => {
    // localization start
    const {t} = useLocalization();
    const screenName = 'ProductDetail';

    return (
        <View style={styles.wrapper}>
            <Text style={styles.title}>{t(`${screenName}.prodDetails`)}</Text>
            <FlatList
                data={attributes}
                numColumns={2}
                columnWrapperStyle={styles.columnWrapperStyle}
                showsVerticalScrollIndicator={false}
                renderItem={({item}) => {
                    const title = item?.title;
                    const values_display_name = item?.values_display_name;
                    const showColorBall = title === 'Color';
                    const values = item?.values;
                    return (
                        <View style={styles.itemContainer}>
                            <View>
                                <Text style={styles.titleText}>{title}</Text>
                                <View>
                                    <View style={styles.valueWrapper}>
                                        {showColorBall && (
                                            <View
                                                style={[styles.colorball, {backgroundColor: values}]}
                                            />
                                        )}
                                        <Text style={styles.valueDisplayText}>
                                            {values_display_name}
                                        </Text>
                                    </View>
                                    <View style={styles.separator} />
                                </View>
                            </View>
                        </View>
                    );
                }}
            />
        </View>
    );
};

export default ProductAttributes;
ProductAttributes.propTypes = {
    attributes: PropTypes.array,
};
const styles = StyleSheet.create({
    wrapper: {
        marginTop: spacing.PRODUCT_DETAIL_V,
        backgroundColor: colors.lotion,
        paddingHorizontal: spacing.SIDE_SPACING,
        paddingVertical: heightToDp(2),
    },
    title: {
        ...fonts.quicksandMedium14,
        color: colors.black,
        marginBottom: spacing.PRODUCT_DETAIL_V,
    },
    columnWrapperStyle: {
        justifyContent: 'space-between',
    },
    titleText: {
        ...fonts.quicksandMedium14,
        color: colors.black,
    // marginBottom: spacing.PRODUCT_DETAIL_V,
    },
    itemContainer: {
        flex: 0.48,
        // borderWidth: 1,
        marginBottom: heightToDp(2),
    },
    separator: {
        borderBottomWidth: 1,
        width: '100%',
        borderBottomColor: colors.platinum,
    },
    valueDisplayText: {
        ...fonts.quicksandRegular14,
        color: colors.black,
    },
    valueWrapper: {
        flexDirection: 'row',
        alignItems: 'center',
        marginVertical: heightToDp(1),
    },
    colorball: {
        height: COLOR_CIRCLE_SIZE,
        width: COLOR_CIRCLE_SIZE,
        borderRadius: COLOR_CIRCLE_SIZE / 2,
        marginRight: Math.round(widthToDp(3.5)),
    },
});
