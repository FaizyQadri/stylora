import {
    Pressable,
    StyleSheet,
    Text,
    View,
    TouchableOpacity,
    Platform,
} from 'react-native';
import React, { useCallback, useEffect, useState } from 'react';
import { BottomSheetView } from '@gorhom/bottom-sheet';
import { FlatList } from 'react-native-gesture-handler';
import fonts from '@constants/fonts';
import colors from '@constants/colors';
import CheckBox from '@react-native-community/checkbox';
import { heightToDp, widthToDp } from '@constants/Responsive';
import spacing from '@constants/spacing';
import BackArrow from '@assets/svg/BackArrow';
import { appBottomSheetRef } from '@constants/refs';
import PropTypes from 'prop-types';
import size from '@constants/size';
import { useLocalization } from 'src/utils/hooks/useLocalization';
const LEFT_V_SPACING = heightToDp(1.5);
const RIGHT_V_SPACING = heightToDp(0.5);
const BACK_BUTTON_SIZE = widthToDp(7);
const BUTTON_CONTAINER_HIEGHT = heightToDp(7);
const INDICATOR_WIDTH = widthToDp(1.5);
const COUNT_BALL_SIZE = Math.round(widthToDp(5));
const ProductFilterSheetContent = ({
    list,
    filterKey,
    onAppyFilterButton,
    onResetButton,
}) => {
    // localization start
    const { t } = useLocalization();
    const screenName = 'Products';

    const [filterList, setFilterlist] = useState(
        Array.isArray(list) ? [...list] : [],
    );
    const [selectedFilter, setSelectedFilter] = useState(filterList[0] || {});
    const showColorBall = selectedFilter.filter_key_name === 'Color';
    const componentConfig = {
        brands: {
            getItemInfo: item => ({
                displayText: item.name,
                selected: item.checkboxValue,
            }),
        },
        categories: {
            getItemInfo: item => ({
                displayText: item.category_name,
                selected: item.checkboxValue,
            }),
        },
        sub_categories: {
            getItemInfo: item => ({
                displayText: `${item.sub_category_name}`,
                selected: item.checkboxValue,
            }),
        },

        discount: {
            getItemInfo: item => ({
                displayText: item.display_text,
                selected: item.checkboxValue,
            }),
        },
        price: {
            getItemInfo: item => ({
                displayText: `${item.min} - ${item.max}`,
                selected: item.checkboxValue,
            }),
        },

        attributes: {
            getItemInfo: item => {
                return {
                    displayText: item.values_display_name,
                    selected: item.checkboxValue,
                };
            },
        },
    };

    const onSelectLocally = item => {
        const copyFilters = [...filterList];
        const canSelectOnlySingle =
            selectedFilter.chekboxSelectionType === 'single';
        const canSelectMultiple =
            selectedFilter.chekboxSelectionType === 'multiple';
        copyFilters.forEach(filter => {
            let enabledFilter = false;
            let enabledFilterCount = 0;
            if (filter.filter_key_name === selectedFilter.filter_key_name) {
                if (canSelectOnlySingle) {
                    filter.value.forEach(element => {
                        element.checkboxValue =
                            element.index === item.index ? !element.checkboxValue : false;
                        if (element.checkboxValue) {
                            enabledFilter = true;
                            enabledFilterCount++;
                        }
                    });
                } else if (canSelectMultiple) {
                    filter.value.forEach(element => {
                        element.checkboxValue =
                            element.index === item.index
                                ? !element.checkboxValue
                                : element.checkboxValue;
                        if (element.checkboxValue) {
                            enabledFilter = true;
                            enabledFilterCount++;
                        }
                    });
                }
                filter.enabledFilter = enabledFilter;
                filter.enabledFilterCount = enabledFilterCount;
            }
        });
        setFilterlist(copyFilters);
    };

    const renderLeftItem = useCallback(
        ({ item }) => {
            const displayText = item?.display_button_text;
            const enabledFilterCount = item?.enabledFilterCount;
            const selectedFilterStyle = {
                backgroundColor:
                    selectedFilter.filter_key_name === item.filter_key_name
                        ? colors.white
                        : colors.lotion,
            };
            return (
                <Pressable
                    android_ripple={{
                        borderless: false,
                        foreground: true,
                        color: colors.black_ripple_color,
                    }}
                    style={[styles.leftItem, selectedFilterStyle]}
                    onPress={() => setSelectedFilter(item)}>
                    <Text
                        style={styles.filteByText}
                        ellipsizeMode={'clip'}
                        numberOfLines={1}
                        allowFontScaling
                        adjustsFontSizeToFit>
                        {displayText}
                    </Text>
                    {!!enabledFilterCount && (
                        <View style={styles.countTextWrapper}>
                            <Text
                                style={styles.filterCountText}
                                ellipsizeMode={'clip'}
                                numberOfLines={1}
                                allowFontScaling
                                adjustsFontSizeToFit>
                                {`${enabledFilterCount < 10 ? enabledFilterCount : '9+'}`}
                            </Text>
                        </View>
                    )}
                    {/* {item.enabledFilter && (
                        <View style={styles.filterIndicator} />
                    )} */}
                </Pressable>
            );
        },
        [filterList, selectedFilter],
    );

    const renderRightItem = useCallback(
        ({ item }) => {
            const { displayText = '', selected = false } =
                componentConfig[selectedFilter.key]?.getItemInfo?.(item);

            const checkboxProps = Platform.select({
                android: {
                    onChange: () => onSelectLocally(item),
                },
                ios: {},
            });

            return (
                <TouchableOpacity
                    style={[styles.rightItem]}
                    onPress={() => onSelectLocally(item)}>
                    <CheckBox
                        value={!!selected}
                        onPress={() => onSelectLocally(item)}
                        boxType={'square'}
                        onCheckColor={colors.white}
                        tintColors={{ true: colors.black, false: colors.grey }}
                        tintColor={colors.grey}
                        onFillColor={colors.black}
                        onTintColor={colors.black}
                        style={styles.checkbox}
                        {...checkboxProps}
                    />
                    <View style={styles.viewWrapper}>
                        <Text style={styles.filterItem}>{displayText}</Text>
                        {showColorBall && (
                            <View
                                style={[styles.colorball, { backgroundColor: item.values }]}
                            />
                        )}
                    </View>
                </TouchableOpacity>
            );
        },
        [filterList, selectedFilter],
    );

    const Button = useCallback(
        ({ title = '', showSeparator = false, onPress }) => (
            <Pressable
                android_ripple={{
                    borderless: false,
                    foreground: true,
                    color: colors.black_ripple_color,
                }}
                onPress={onPress}
                style={styles.button}>
                <Text style={styles.btnText}>{title}</Text>
                {showSeparator && <View style={styles.separator} />}
            </Pressable>
        ),
        [filterList, selectedFilter],
    );

    const onApply = () => {
        closeModal();
        onAppyFilterButton(filterList, filterKey);
    };
    const onReset = () => {
        const copyFilters = [...filterList];
        copyFilters.forEach(filter => {
            filter.value.forEach(element => {
                element.checkboxValue = false;
            });
        });
        onResetButton(copyFilters);
        closeModal();
    };

    const closeModal = () => appBottomSheetRef.current.close();

    useEffect(() => {
        setFilterlist([...list]);
    }, [list]);

    return (
        <React.Fragment>
            <BottomSheetView style={styles.headerContainer}>
                <BottomSheetView style={styles.iconWrapper}>
                    <Pressable
                        android_ripple={{
                            borderless: true,
                            foreground: true,
                            color: colors.black_ripple_color,
                        }}
                        onPress={closeModal}
                        style={styles.headerBackBtnStyle}>
                        <BackArrow width={'90%'} height={'90%'} />
                    </Pressable>
                </BottomSheetView>
                <Text style={styles.headingText}>
                    {t(`${screenName}.filterProducts`)}
                </Text>
            </BottomSheetView>
            <View>
                <BottomSheetView style={styles.rootContainer}>
                    <BottomSheetView style={styles.leftContainer}>
                        <FlatList
                            data={filterList}
                            renderItem={renderLeftItem}
                            showsVerticalScrollIndicator={false}
                            contentContainerStyle={styles.leftContentContainerStyle}
                            keyExtractor={item => `${item.filter_key_name}${item.key}`}
                        />
                    </BottomSheetView>
                    <BottomSheetView style={styles.rightContainer}>
                        <FlatList
                            data={
                                Array.isArray(selectedFilter?.value)
                                    ? selectedFilter?.value
                                    : []
                            }
                            showsVerticalScrollIndicator={false}
                            renderItem={renderRightItem}
                            contentContainerStyle={styles.rightContentContainerStyle}
                            style={styles.rightListStyle}
                        />
                    </BottomSheetView>
                </BottomSheetView>
            </View>
            <BottomSheetView style={styles.buttonWrapper}>
                <Button
                    title={t(`${screenName}.reset`)}
                    showSeparator
                    onPress={onReset}
                />
                <Button title={t(`${screenName}.apply`)} onPress={onApply} />
            </BottomSheetView>
        </React.Fragment>
    );
};
ProductFilterSheetContent.propTypes = {
    list: PropTypes.array,
    filterKey: PropTypes.string,
    onAppyFilterButton: PropTypes.func,
    onResetButton: PropTypes.func,
};
export default ProductFilterSheetContent;

const styles = StyleSheet.create({
    rootContainer: {
        flexDirection: 'row',
        marginBottom: BUTTON_CONTAINER_HIEGHT,
    },
    leftContainer: {
        flex: 0.4,
    },
    rightContainer: {
        flex: 0.6,
    },
    filteByText: {
        ...fonts.quicksandMedium14,
        color: colors.black,
    },
    filterItem: {
        ...fonts.quicksandRegular12,
        color: colors.black,
        marginLeft: widthToDp(4),
    },
    leftItem: {
        borderBottomWidth: 1,
        borderBottomColor: colors.platinum,
        paddingBottom: LEFT_V_SPACING,
        paddingTop: LEFT_V_SPACING,
        paddingLeft: widthToDp(0.5),
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
    },
    rightItem: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingBottom: RIGHT_V_SPACING,
        paddingTop: RIGHT_V_SPACING,
    },
    rightContentContainerStyle: {
        paddingHorizontal: spacing.SIDE_SPACING,
        paddingBottom: BUTTON_CONTAINER_HIEGHT,
    },
    checkbox: {
        width: widthToDp(2.5),
        height: heightToDp(2.5),
        marginVertical: heightToDp(1.3),
        flex: 0.2,
    },
    viewWrapper: {
        flex: 0.8,
        flexDirection: 'row',
        justifyContent: 'flex-start',
        alignItems: 'center',
    },
    headerContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingBottom: heightToDp(1),
        paddingTop: heightToDp(1),
        paddingHorizontal: spacing.SIDE_SPACING,
    },
    headingText: {
        ...fonts.quicksandBold16,
        color: colors.black,
        flex: 0.6,
    },
    iconWrapper: {
        flex: 0.4,
    },
    headerBackBtnStyle: {
        width: BACK_BUTTON_SIZE,
        height: BACK_BUTTON_SIZE,
        borderRadius: BACK_BUTTON_SIZE / 2,
        justifyContent: 'center',
        alignItems: 'center',
    },
    rightListStyle: {
        height: '95%',
    },
    buttonWrapper: {
        width: '100%',
        position: 'absolute',
        zIndex: 1,
        bottom: 0,
        height: BUTTON_CONTAINER_HIEGHT,
        left: 0,
        flexDirection: 'row',
        borderTopWidth: 0.5,
        borderTopColor: colors.platinum,
        backgroundColor: colors.white,
    },
    btnText: {
        ...fonts.quicksandRegular14,
        color: colors.black,
        textTransform: 'uppercase',
        opacity: 1,
    },
    button: {
        flex: 0.5,
        height: '100%',
        justifyContent: 'center',
        alignItems: 'center',
    },
    separator: {
        height: '70%',
        right: 0,
        borderWidth: 0.3,
        borderColor: colors.platinum,
        position: 'absolute',
    },
    leftContentContainerStyle: {
        paddingBottom: BUTTON_CONTAINER_HIEGHT,
    },
    colorball: {
        width: size.PRODUCT_FILTER_COLOR_BALL,
        height: size.PRODUCT_FILTER_COLOR_BALL,
        borderRadius: size.PRODUCT_FILTER_COLOR_BALL / 2,
        marginHorizontal: widthToDp(2),
    },
    filterIndicator: {
        width: INDICATOR_WIDTH,
        height: INDICATOR_WIDTH,
        borderRadius: INDICATOR_WIDTH / 2,
        backgroundColor: colors.red,
        marginHorizontal: 5,
    },
    filterCountText: {
        ...fonts.quicksandRegular12,
        color: colors.white,
    },
    countTextWrapper: {
        width: COUNT_BALL_SIZE,
        height: COUNT_BALL_SIZE,
        borderRadius: COUNT_BALL_SIZE / 2,
        backgroundColor: colors.black,
        justifyContent: 'center',
        alignItems: 'center',
        marginRight: widthToDp(2),
        paddingBottom: 2,
    },
});
