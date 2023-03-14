import {StyleSheet, Text, TouchableOpacity} from 'react-native';
import React, {useCallback} from 'react';
import fonts from '@constants/fonts';
import colors from '@constants/colors';
import XIcon from '@assets/svg/XIcon';
import spacing from '@constants/spacing';
import {BottomSheetView, BottomSheetFlatList} from '@gorhom/bottom-sheet';
import {heightToDp, widthToDp} from '@constants/Responsive';
import PropTypes from 'prop-types';
import RadioButton from '@components/Button/RadioButton';
import {appBottomSheetRef} from '@constants/refs';

const CIRCLE_SIZE = widthToDp(5);
const V_SPACING = heightToDp(2);
const CategorySheetContent = ({
    list,
    title,
    listType,
    filterKey,
    appliedFilters,
    onAppyFilterButton,
}) => {
    const categorySheetConfig = {
        category: {
            getItemInfo: item => ({
                displayText: item.super_category_name,
                selected: item.checkboxValue,
            }),
        },
        sort_by: {
            getItemInfo: item => ({
                displayText: item.display_name,
                selected: item.checkboxValue,
            }),
        },
    };

    const onChangeFilter = (filterKey, item) => {
        const cloneList = [...list];
        cloneList.forEach(element => {
            if (filterKey === 'sort_by') {
                element.checkboxValue =
          element.display_name === item.display_name
              ? !element.checkboxValue
              : false;
            }
            if (filterKey === 'category') {
                element.checkboxValue =
          element.id === item.id ? !element.checkboxValue : false;
            }
        });
        onAppyFilterButton(cloneList, filterKey);
    };

    const renderItem = useCallback(
        ({item}) => {
            const {displayText, selected} =
        categorySheetConfig[listType]?.getItemInfo(item);
            return (
                <TouchableOpacity
                    style={styles.bottomsheetItem}
                    onPress={() => onChangeFilter(filterKey, item)}>
                    <Text style={styles.itemText}>{displayText}</Text>
                    <RadioButton selected={selected} />
                </TouchableOpacity>
            );
        },
        [list, appliedFilters],
    );

    const requestClose = () => appBottomSheetRef.current?.close();

    return (
        <React.Fragment>
            <BottomSheetView style={styles.headingContainer}>
                <Text style={styles.heading}>{title}</Text>
                <TouchableOpacity onPress={requestClose}>
                    <XIcon />
                </TouchableOpacity>
            </BottomSheetView>
            <BottomSheetFlatList
                data={list}
                renderItem={renderItem}
                showsVerticalScrollIndicator={false}
                showsHorizontalScrollIndicator={false}
            />
        </React.Fragment>
    );
};
CategorySheetContent.propTypes = {
    list: PropTypes.array,
    title: PropTypes.string,
    onClose: PropTypes.func,
    listType: PropTypes.string,
    filterKey: PropTypes.string,
    appliedFilters: PropTypes.object,
    onAppyFilterButton: PropTypes.func,
};
export default CategorySheetContent;

const styles = StyleSheet.create({
    container: {
        paddingHorizontal: spacing.SIDE_SPACING,
    },
    headingContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingBottom: V_SPACING,
    },
    heading: {
        ...fonts.quicksandMedium14,
        color: colors.black,
    },
    bottomsheetItem: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        paddingVertical: V_SPACING,
    },
    itemText: {
        ...fonts.quicksandRegular14,
        color: colors.black,
    },
    circleStyle: {
        width: CIRCLE_SIZE,
        height: CIRCLE_SIZE,
        borderRadius: CIRCLE_SIZE / 2,
        borderWidth: 1,
    },
});
