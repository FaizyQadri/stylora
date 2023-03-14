import XIcon from '@assets/svg/XIcon';
import colors from '@constants/colors';
import fonts from '@constants/fonts';
import {heightToDp, widthToDp} from '@constants/Responsive';
import spacing from '@constants/spacing';
import {
    BottomSheetFlatList,
    BottomSheetView,
    TouchableOpacity,
    TouchableWithoutFeedback,
} from '@gorhom/bottom-sheet';
import React, {useState} from 'react';
import {StyleSheet, Text, View} from 'react-native';
import PropTypes from 'prop-types';
import CustomButton from '@components/Button/CustomButton';
import {useLocalization} from 'src/utils/hooks/useLocalization';

const CONTAINER_SIZE = Math.round(widthToDp(9));
const QuantitySheetContent = ({
    onUpdateCartItem,
    onCloseButton,
    productQuantity,
    maxQuantityRange,
}) => {
    // localization start
    const {t} = useLocalization();
    const screenName = 'MyBag';

    const [selectedQuantity, setSelectedQuantity] = useState(
        Number(productQuantity),
    );
    const data = Array.from({length: maxQuantityRange}).map(
        (item, index) => index + 1,
    );
    const onDone = () => {
        onUpdateCartItem({
            selectedQuantity,
        });
        onCloseButton();
    };
    return (
        <BottomSheetView style={styles.wrapper}>
            <View style={styles.xbtnWrapper}>
                <TouchableOpacity style={styles.xBtn} onPress={onCloseButton}>
                    <XIcon />
                </TouchableOpacity>
            </View>
            <Text style={styles.heading}>{t(`${screenName}.selectQty`)}</Text>
            <BottomSheetFlatList
                data={data}
                renderItem={({item}) => {
                    return (
                        <TouchableWithoutFeedback onPress={() => setSelectedQuantity(item)}>
                            <BottomSheetView
                                style={[
                                    styles.container,
                                    selectedQuantity === item && styles.selectedContainer,
                                ]}>
                                <Text style={styles.quantityText}>{item}</Text>
                            </BottomSheetView>
                        </TouchableWithoutFeedback>
                    );
                }}
                ItemSeparatorComponent={() => (
                    <BottomSheetView style={styles.itemSeparator} />
                )}
                horizontal
                showsHorizontalScrollIndicator={false}
                contentContainerStyle={styles.contentContainerStyle}
                showsVerticalScrollIndicator={false}
            />
            <CustomButton title={t(`${screenName}.done`)} onPress={onDone} />
            {/* <TouchableOpacity
                style={styles.button}
                activeOpacity={0.7}
                onPress={onDone}>
                <Text style={styles.buttonText}>{'Done'}</Text>
            </TouchableOpacity> */}
        </BottomSheetView>
    );
};
const styles = StyleSheet.create({
    wrapper: {
        flex: 1,
    },
    xbtnWrapper: {
        alignItems: 'flex-end',
        paddingHorizontal: spacing.SIDE_SPACING,
    },
    xBtn: {
        paddingHorizontal: spacing.SIDE_SPACING,
    },
    heading: {
        ...fonts.quicksandMedium16,
        color: colors.black,
        paddingHorizontal: spacing.SIDE_SPACING,
    },
    container: {
        borderWidth: 0.5,
        borderRadius: 2,
        borderColor: colors.platinum,
        backgroundColor: colors.lotion,
        minHeight: CONTAINER_SIZE,
        minWidth: CONTAINER_SIZE,
        justifyContent: 'center',
        alignItems: 'center',
    },
    quantityText: {
        ...fonts.quicksandRegular16,
        color: colors.black,
    },
    contentContainerStyle: {
        marginTop: heightToDp(3),
        paddingHorizontal: spacing.SIDE_SPACING,
    },
    selectedContainer: {
        borderColor: colors.black,
        borderWidth: 0.9,
    },
    button: {
        backgroundColor: colors.black,
        justifyContent: 'center',
        alignItems: 'center',
        paddingBottom: heightToDp(2),
        paddingTop: heightToDp(1),
        borderBottomWidth: 0.9,
        borderBottomColor: colors.black,
    },
    buttonText: {
        color: colors.white,
        ...fonts.quicksandMedium16,
    },
    itemSeparator: {
        marginRight: widthToDp(4),
    },
});
QuantitySheetContent.propTypes = {
    onUpdateCartItem: PropTypes.func,
    onCloseButton: PropTypes.func,
    productQuantity: PropTypes.string,
    maxQuantityRange: PropTypes.number,
};
export default QuantitySheetContent;
