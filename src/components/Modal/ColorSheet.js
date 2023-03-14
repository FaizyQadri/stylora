import {StyleSheet} from 'react-native';
import React, {useMemo} from 'react';
import {BottomSheetBackdrop, BottomSheetModal} from '@gorhom/bottom-sheet';
import {colorFilterRef} from '@constants/refs';
import PropTypes from 'prop-types';
import ColorSizeSheetContent from '@screens/MyBag/components/ColorSizeSheetContent';
import spacing from '@constants/spacing';

const ColorSheet = ({onDismiss}) => {
    const snapPoints = useMemo(() => ['50%'], []);

    return (
        <BottomSheetModal
            ref={colorFilterRef}
            index={0}
            snapPoints={snapPoints}
            enablePanDownToClose
            containerStyle={styles.bottomSheetStyle}
            handleIndicatorStyle={styles.handleIndicatorStyle}
            onDismiss={onDismiss}
            backdropComponent={props => (
                <BottomSheetBackdrop
                    {...props}
                    pressBehavior={'close'}
                    disappearsOnIndex={-1}
                    appearsOnIndex={0}
                />
            )}>
            <ColorSizeSheetContent />
        </BottomSheetModal>
    );
};

ColorSheet.propTypes = {
    onDismiss: PropTypes.func,
};
export default ColorSheet;

const styles = StyleSheet.create({
    bottomSheetStyle: {
        zIndex: 100,
    },
    handleIndicatorStyle: {},
    contentStyle: {
        paddingHorizontal: spacing.SIDE_SPACING,
    },
});
