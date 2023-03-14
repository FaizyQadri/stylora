import {ScrollView, StyleSheet, Text, View, Pressable} from 'react-native';
import React from 'react';
import fonts from '@constants/fonts';
import colors from '@constants/colors';
import {heightToDp, widthToDp} from '@constants/Responsive';
import PropTypes from 'prop-types';
const V_SPACING = heightToDp(2);
const H_SPACING = widthToDp(3);
const BORDER_LINE_WIDTH = widthToDp(0.3);
const CategoriesTabBar = ({data = [], requestTabChange, activeTab}) => {
    return (
        <View>
            <ScrollView
                horizontal
                style={styles.scrollViewStyle}
                showsHorizontalScrollIndicator={false}
                contentContainerStyle={styles.contentContainerStyle}>
                <View style={styles.tabContainer}>
                    {data.map((item, index) => {
                        return (
                            <Pressable
                                android_ripple={{
                                    borderless: false,
                                    foreground: true,
                                    color: colors.black_ripple_color,
                                }}
                                style={[styles.tabItemContainer]}
                                onPress={() =>
                                    requestTabChange(item.super_category_name)
                                }
                                key={index}>
                                <View style={styles.textContainer}>
                                    <Text style={styles.label}>
                                        {item.super_category_name}
                                    </Text>
                                </View>
                                {item.super_category_name === activeTab && (
                                    <View style={styles.line} />
                                )}
                            </Pressable>
                        );
                    })}
                </View>
            </ScrollView>
        </View>
    );
};
CategoriesTabBar.propTypes = {
    data: PropTypes.array,
    requestTabChange: PropTypes.func,
    activeTab: PropTypes.string,
};
export default CategoriesTabBar;

const styles = StyleSheet.create({
    tabContainer: {
        flexDirection: 'row',
        justifyContent: 'center',
        alignSelf: 'center',
    },
    scrollViewStyle: {},
    contentContainerStyle: {
        minWidth: widthToDp(100),
    },
    tabItemContainer: {
        flex: 1,
    },
    label: {
        ...fonts.quicksandRegular14,
        color: colors.black,
    },
    textContainer: {
        paddingVertical: V_SPACING,
        paddingHorizontal: H_SPACING,
        alignSelf: 'center',
    },
    line: {
        width: '100%',
        borderWidth: BORDER_LINE_WIDTH,
        backgroundColor: colors.black,
        borderRadius: widthToDp(10),
    },
});
