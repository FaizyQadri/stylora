import {StyleSheet, Text, TouchableOpacity, View} from 'react-native';
import React, {useCallback} from 'react';
import fonts from '@constants/fonts';
import colors from '@constants/colors';
import ForwardArrow from '@assets/svg/ForwardArrow';
import spacing from '@constants/spacing';
import {BottomSheetView, BottomSheetScrollView} from '@gorhom/bottom-sheet';
import {heightToDp, widthToDp} from '@constants/Responsive';
import PropTypes from 'prop-types';
import RadioButton from '@components/Button/RadioButton';
import {appBottomSheetRef} from '@constants/refs';
import {useLocalization} from 'src/utils/hooks/useLocalization';

const CIRCLE_SIZE = widthToDp(5);
const V_SPACING = heightToDp(2);

const EXTRA_SPACE = 30;
const PADDING_BOTTOM = V_SPACING + EXTRA_SPACE + V_SPACING;
export default function OrderStatusContentSheet({
    list,
    listTwo,
    title,
    listType,
    filterKey,
    appliedFilters,
    onAppyFilterButton,
}) {
    // localization start
    const {t} = useLocalization();
    const screenName = 'MyOrders';

    const isListEmpty = list?.length === 0;
    const categorySheetConfig = {
        orderStatus: {
            getItemInfo: item => ({
                displayText: item.display_name,
                selected: item.checkboxValue,
            }),
        },
    };

    const onChangeFilter = (filterKey, item) => {
        const cloneList = [...list];
        cloneList.forEach(element => {
            if (filterKey === 'orderStatus') {
                element.checkboxValue =
          element.display_name === item.display_name
              ? !element.checkboxValue
              : false;
            }
        });
        onAppyFilterButton(cloneList, filterKey);
    };

    const onChangeFilter2 = (filterKey, item) => {
        const filterTime = [...listTwo];
        filterTime.forEach(element => {
            if (filterKey === 'orderStatus') {
                element.checkboxValue =
          element.display_name === item.display_name
              ? !element.checkboxValue
              : false;
            }
        });
        onAppyFilterButton(filterTime, filterKey, true);
    };

    const renderItem = useCallback(
        ({item}) => {
            const {displayText, selected} =
        categorySheetConfig[listType]?.getItemInfo(item);
            return (
                <TouchableOpacity
                    style={[styles.bottomsheetItem]}
                    onPress={() => onChangeFilter(filterKey, item)}>
                    <Text style={styles.itemText}>{displayText}</Text>
                    <RadioButton selected={selected} />
                </TouchableOpacity>
            );
        },
        [list, appliedFilters],
    );

    const renderItem2 = useCallback(
        ({item}) => {
            const {displayText, selected} =
        categorySheetConfig[listType]?.getItemInfo(item);
            return (
                <TouchableOpacity
                    style={[styles.bottomsheetItem]}
                    onPress={() => onChangeFilter2(filterKey, item)}>
                    <Text style={styles.itemText}>{displayText}</Text>
                    <RadioButton selected={selected} />
                </TouchableOpacity>
            );
        },
        [listTwo, appliedFilters],
    );

    const requestClose = () => appBottomSheetRef.current?.close();

    const orderStatusFilter = list => {
        return list.map((item, index) => {
            return <React.Fragment key={index}>{renderItem({item})}</React.Fragment>;
        });
    };

    const timeFilter = (
        <React.Fragment>
            <View style={styles.itemSeprator} />
            <Text style={styles.filterByTime}>{t(`${screenName}.filterByTime`)}</Text>
            {listTwo.map((item, index) => {
                return (
                    <React.Fragment key={index}>{renderItem2({item})}</React.Fragment>
                );
            })}
        </React.Fragment>
    );

    return (
        <React.Fragment>
            <BottomSheetView style={styles.headingContainer}>
                <Text style={styles.heading}>{title}</Text>
                <TouchableOpacity onPress={requestClose}>
                    <ForwardArrow width={V_SPACING} height={V_SPACING} />
                </TouchableOpacity>
            </BottomSheetView>
            <BottomSheetScrollView
                contentContainerStyle={[
                    styles.contentContainerStyle,
                    isListEmpty && styles.specificStyle,
                ]}
                showsVerticalScrollIndicator={false}>
                {orderStatusFilter(list)}
                {timeFilter}
            </BottomSheetScrollView>
        </React.Fragment>
    );
}

OrderStatusContentSheet.propTypes = {
    list: PropTypes.array,
    listTwo: PropTypes.array,
    title: PropTypes.string,
    onClose: PropTypes.func,
    listType: PropTypes.string,
    filterKey: PropTypes.string,
    appliedFilters: PropTypes.object,
    onAppyFilterButton: PropTypes.func,
};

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
        ...fonts.quicksandMedium16,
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
    contentContainerStyle: {
        paddingBottom: PADDING_BOTTOM,
    },
    itemSeprator: {
        borderWidth: 0.7,
        borderColor: colors.black_ripple_color,
        marginVertical: heightToDp(1),
    },
    filterByTime: {
        ...fonts.quicksandMedium16,
        color: colors.black,
        marginVertical: heightToDp(2),
    },
});
