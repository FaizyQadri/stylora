import {BackHandler, StyleSheet} from 'react-native';
import React, {useEffect, useMemo} from 'react';
import {appBottomSheetRef} from '@constants/refs';
import BottomSheet, {BottomSheetBackdrop} from '@gorhom/bottom-sheet';
import ProductFilterSheetContent from '@screens/Products/components/ProductFilterSheetContent';
import PropTypes from 'prop-types';
import CategorySheetContent from '@screens/Products/components/CategorySheetContent';
import spacing from '@constants/spacing';
import Loader from '@components/Animation/Loader';
import commonStyle from '@styles/commonStyle';
import OrderStatusContentSheet from '@screens/MyOrders/components/OrderStatusContentSheet';

const AppBottomSheet = ({
    snapPoints,
    closeAppBottomSheet,
    sheetType,
    list,
    listTwo,
    isVisible,
    appliedFilters,
    loader,
    onAppyFilterButton,
    onResetButton,
}) => {
    const onBackButton = () => {
        if (isVisible) {
            appBottomSheetRef.current?.close();
            return true;
        }
    };

    useEffect(() => {
        const unsubscribe = BackHandler.addEventListener(
            'hardwareBackPress',
            onBackButton,
        );

        return () => unsubscribe.remove();
    }, [isVisible]);

    const componentConfig = {
        category: {
            renderContent: (
                <CategorySheetContent
                    list={list}
                    title={'Category'}
                    listType={sheetType}
                    filterKey={'category'}
                    appliedFilters={appliedFilters}
                    onAppyFilterButton={onAppyFilterButton}
                />
            ),
        },
        filter: {
            renderContent: (
                <ProductFilterSheetContent
                    list={list}
                    filterKey={'filter'}
                    appliedFilters={appliedFilters}
                    onAppyFilterButton={onAppyFilterButton}
                    onResetButton={onResetButton}
                />
            ),
            backgroundStyle: styles.backgroundStyle,
        },
        sort_by: {
            renderContent: (
                <CategorySheetContent
                    list={list}
                    title={'Sort by'}
                    listType={sheetType}
                    filterKey={'sort_by'}
                    appliedFilters={appliedFilters}
                    onAppyFilterButton={onAppyFilterButton}
                />
            ),
        },
        orderStatus: {
            renderContent: (
                <OrderStatusContentSheet
                    list={list}
                    listTwo={listTwo}
                    title={'Order Status'}
                    listType={sheetType}
                    filterKey={'orderStatus'}
                    appliedFilters={appliedFilters}
                    onAppyFilterButton={onAppyFilterButton}
                />
            ),
        },
    };

    const snaps = useMemo(() => snapPoints, []);
    return (
        <BottomSheet
            ref={appBottomSheetRef}
            index={0}
            containerStyle={styles.bottomSheetStyle}
            snapPoints={snaps}
            enablePanDownToClose={true}
            onClose={closeAppBottomSheet}
            style={styles.contentStyle}
            animateOnMount={true}
            enableOverDrag={false}
            handleIndicatorStyle={commonStyle.handleIndicatorStyle}
            backgroundStyle={[componentConfig[sheetType].backgroundStyle]}
            backdropComponent={props => (
                <BottomSheetBackdrop
                    {...props}
                    pressBehavior={'close'}
                    disappearsOnIndex={-1}
                    appearsOnIndex={0}
                />
            )}>
            {loader ? <Loader /> : null}
            {!!componentConfig[sheetType] &&
        !loader &&
        componentConfig[sheetType].renderContent}
        </BottomSheet>
    );
};
AppBottomSheet.propTypes = {
    snapPoints: PropTypes.array,
    closeAppBottomSheet: PropTypes.func,
    sheetType: PropTypes.string,
    list: PropTypes.array,
    listTwo: PropTypes.array,
    isVisible: PropTypes.bool,
    appliedFilters: PropTypes.object,
    loader: PropTypes.bool,
    setFilters: PropTypes.func,
    onAppyFilterButton: PropTypes.func,
    onResetButton: PropTypes.func,
};
export default AppBottomSheet;

const styles = StyleSheet.create({
    bottomSheetStyle: {
        zIndex: 100,
    },
    contentStyle: {
        paddingHorizontal: spacing.SIDE_SPACING,
    },
    backgroundStyle: {
        borderRadius: 0,
    },
});
