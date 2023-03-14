import {StyleSheet, View} from 'react-native';
import React, {useCallback} from 'react';
import colors from '@constants/colors';
import ProductFilterIcon from '@assets/svg/ProductFilterIcon';
import SortIcon from '@assets/svg/SortIcon';
import CategoriesTabIcon from '@assets/svg/CategoriesTabIcon';

import FilterButton from './FilterButton';
import spacing from '@constants/spacing';
import size from '@constants/size';
import {widthToDp} from '@constants/Responsive';

import PropTypes from 'prop-types';
import {useLocalization} from 'src/utils/hooks/useLocalization';

const FilterBar = ({
    openAppBottomSheet,
    sort_byFlag,
    categoryFlag,
    filterFlag,
    addExtraStyle,
    filterIndicator,
}) => {
    // localization start
    const {t} = useLocalization();
    const screenName = 'Products';

    const openSortbyFilter = useCallback(() => {
        openAppBottomSheet('sort_by');
    }, []);

    const openCategoryFilter = useCallback(() => {
        openAppBottomSheet('category');
    }, []);

    const openProductFilter = useCallback(() => {
        openAppBottomSheet('filter');
    }, []);
    return (
        <View style={styles.container}>
            {sort_byFlag && (
                <FilterButton
                    title={t(`${screenName}.sort`)}
                    Icon={SortIcon}
                    showSeparator={categoryFlag || filterFlag ? true : false}
                    onPress={openSortbyFilter}
                    containerStyle={[
                        styles.sortBtnContainer,
                        addExtraStyle && styles.extraContainerStyle,
                    ]}
                    filterEnabled={filterIndicator.sort_by}
                />
            )}
            {categoryFlag && (
                <FilterButton
                    title={t(`${screenName}.category`)}
                    Icon={CategoriesTabIcon}
                    onPress={openCategoryFilter}
                    showSeparator={filterFlag ? true : false}
                    containerStyle={[
                        styles.categoryBtnContainer,
                        addExtraStyle && styles.extraContainerStyle,
                    ]}
                    filterEnabled={filterIndicator.category}
                />
            )}
            {filterFlag && (
                <FilterButton
                    title={t(`${screenName}.filter`)}
                    Icon={ProductFilterIcon}
                    onPress={openProductFilter}
                    containerStyle={[
                        styles.filterBtnContainer,
                        addExtraStyle && styles.extraContainerStyle,
                    ]}
                    filterEnabled={filterIndicator.filter}
                />
            )}
        </View>
    );
};

FilterBar.propTypes = {
    openAppBottomSheet: PropTypes.func,
    categoryFlag: PropTypes.bool,
    filterFlag: PropTypes.bool,
    sort_byFlag: PropTypes.bool,
    addExtraStyle: PropTypes.bool,
    filterIndicator: PropTypes.object,
};

export default FilterBar;

const styles = StyleSheet.create({
    container: {
        position: 'absolute',
        zIndex: 1,
        bottom: 0,
        backgroundColor: colors.platinum,
        width: '100%',
        flexDirection: 'row',
        paddingHorizontal: spacing.SIDE_SPACING * 2,
        height: size.PRODUCT_FILTER_BAR_HEIGHT,
        borderTopRightRadius: widthToDp(2),
        borderTopLeftRadius: widthToDp(2),
        justifyContent: 'space-between',
    },
    sortBtnContainer: {
        justifyContent: 'flex-start',
        flex: 0.3,
    },

    categoryBtnContainer: {
        flex: 0.4,
        justifyContent: 'center',
    },
    filterBtnContainer: {
        justifyContent: 'flex-end',
        flex: 0.3,
    },
    extraContainerStyle: {
        flex: 1,
        justifyContent: 'center',
    },
});
