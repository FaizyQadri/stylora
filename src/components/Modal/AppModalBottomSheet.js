import {StyleSheet} from 'react-native';
import React, {useMemo} from 'react';
import {BottomSheetBackdrop, BottomSheetModal} from '@gorhom/bottom-sheet';
import {appModalBottomSheetRef} from '@constants/refs';
// import ColorSizeSheetContent from '@screens/MyBag/components/ColorSizeSheetContent';
import spacing from '@constants/spacing';
import {BackHandler} from 'react-native';
import {useEffect} from 'react';
import QuantitySheetContent from '@screens/MyBag/components/QuantitySheetContent';
import ColorSizeSheetContent from '@screens/MyBag/components/ColorSizeSheetContent';
import commonStyle from '@styles/commonStyle';
import PropTypes from 'prop-types';

const AppModalBottomSheet = ({
    snapPoints,
    sheetType,
    isVisible,
    closeBottomSheetModal,
    enableOverDrag,
    onUpdateCartItem,
    productQuantity,
    enableContentPanningGesture,
    maxQuantityRange,
}) => {
    const onBackButton = () => {
        if (isVisible) {
            closeBottomSheetModal();
            return true;
        }
    };
    const componentConfig = useMemo(
        () => ({
            colors: {
                renderContent: <ColorSizeSheetContent />,
            },
            quantity: {
                renderContent: (
                    <QuantitySheetContent
                        onCloseButton={closeBottomSheetModal}
                        onUpdateCartItem={onUpdateCartItem}
                        productQuantity={productQuantity}
                        maxQuantityRange={maxQuantityRange}
                    />
                ),
            },
        }),
        [],
    );

    useEffect(() => {
        const unsubscribe = BackHandler.addEventListener(
            'hardwareBackPress',
            onBackButton,
        );

        return () => unsubscribe.remove();
    }, [isVisible]);

    return (
        <BottomSheetModal
            style={styles.contentStyle}
            animateOnMount={true}
            backgroundStyle={[componentConfig[sheetType].backgroundStyle]}
            ref={appModalBottomSheetRef}
            index={0}
            snapPoints={snapPoints}
            enablePanDownToClose={true}
            containerStyle={styles.bottomSheetStyle}
            handleIndicatorStyle={commonStyle.handleIndicatorStyle}
            onDismiss={closeBottomSheetModal}
            enableOverDrag={enableOverDrag || false}
            enableContentPanningGesture={enableContentPanningGesture}
            backdropComponent={props => (
                <BottomSheetBackdrop
                    {...props}
                    pressBehavior={'close'}
                    disappearsOnIndex={-1}
                    appearsOnIndex={0}
                />
            )}>
            {!!componentConfig[sheetType]?.renderContent &&
        componentConfig[sheetType]?.renderContent}
        </BottomSheetModal>
    );
};

AppModalBottomSheet.propTypes = {
    onDismiss: PropTypes.func,
    sheetType: PropTypes.string,
    snapPoints: PropTypes.array,
    list: PropTypes.array,
    closeBottomSheetModal: PropTypes.func,
    isVisible: PropTypes.bool,
    enableOverDrag: PropTypes.bool,
    onUpdateCartItem: PropTypes.func,
    productQuantity: PropTypes.string,
    enableContentPanningGesture: PropTypes.bool,
    onFilterOrderStatus: PropTypes.func,
    maxQuantityRange: PropTypes.number,
};
export default React.memo(AppModalBottomSheet);

const styles = StyleSheet.create({
    bottomSheetStyle: {
        zIndex: 100,
    },
    handleIndicatorStyle: {},
    contentStyle: {
        paddingHorizontal: spacing.SIDE_SPACING,
    },
});
