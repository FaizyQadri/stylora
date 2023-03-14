import {StyleSheet, Text, TouchableOpacity, View} from 'react-native';
import React, {useCallback} from 'react';
import fonts from '@constants/fonts';
import colors from '@constants/colors';
import XIcon from '@assets/svg/XIcon';
import spacing from '@constants/spacing';
import {BottomSheetView, BottomSheetFlatList} from '@gorhom/bottom-sheet';
import {heightToDp, widthToDp} from '@constants/Responsive';
import {appModalBottomSheetRef, colorFilterRef} from '@constants/refs';

const COLOR_CIRCLE_SIZE = widthToDp(6);
const V_SPACING = heightToDp(2);
const SIZE_BOX = widthToDp(9);
const SIZE_BOX_RADIUS = widthToDp(1);

const ColorSizeSheetContent = () => {
    const colors = [
        '#A8C0D8',
        '#E65242',
        '#6DBDF3',
        '#F8D457',
        '#42E662',
        '#5C7789',
        '#57ECF8',
    ];
    const sizes = ['S', 'M', 'L', 'XL', 'XXL'];
    const renderItem = useCallback(
        () => (
            <BottomSheetView style={styles.bottomsheetItem}>
                <View style={styles.colorSection}>
                    <View style={styles.colorWrapper}>
                        <Text style={styles.heading}>{'Color'} </Text>
                        <Text style={styles.selectedColorText}>{'White'} </Text>
                    </View>
                    <View style={styles.colors}>
                        {colors.map((item, index) => {
                            return (
                                <View
                                    style={[
                                        styles.colorItem,
                                        getDynamicColor(item).container,
                                    ]}
                                    key={index}
                                />
                            );
                        })}
                    </View>
                </View>
                <View style={styles.sizeSection}>
                    <Text style={styles.heading}>{'Size'} </Text>
                    <View style={styles.sizeWrapper}>
                        {sizes.map((item, index) => {
                            return (
                                <View style={styles.sizeItem} key={index}>
                                    <Text style={styles.sizeText}>{item}</Text>
                                </View>
                            );
                        })}
                    </View>
                </View>
                <View style={styles.quantitySection}>
                    <Text style={styles.heading}>{'Quantity'} </Text>
                    <View style={styles.sizeWrapper}>
                        <TouchableOpacity style={styles.quantityButtonWrapper}>
                            <Text style={styles.quantityButton}>{'-'}</Text>
                        </TouchableOpacity>
                        <View style={styles.sizeItem}>
                            <Text style={styles.sizeText}>{'2'}</Text>
                        </View>
                        <TouchableOpacity style={styles.quantityButtonWrapper}>
                            <Text style={styles.quantityButton}>{'+'}</Text>
                        </TouchableOpacity>
                    </View>
                </View>
            </BottomSheetView>
        ),
        [],
    );
    const closeModal = () => appModalBottomSheetRef.current?.close();
    return (
        <React.Fragment>
            <BottomSheetView style={styles.headingContainer}>
                <TouchableOpacity style={styles.closeIcon} onPress={closeModal}>
                    <XIcon width={widthToDp(6)} height={widthToDp(6)} />
                </TouchableOpacity>
                <Text style={styles.productNameText}>
                    {'Rib Button Drawstring Midi Dress'}
                </Text>
                <Text style={styles.productPrice}>{'Rs. 1920'}</Text>
            </BottomSheetView>
            <BottomSheetFlatList
                data={Array(1).fill('0')}
                renderItem={renderItem}
                style={{flex: 1}}
                showsVerticalScrollIndicator={false}
            />
        </React.Fragment>
    );
};

export default ColorSizeSheetContent;

const styles = StyleSheet.create({
    headingContainer: {
        paddingBottom: V_SPACING,
        paddingHorizontal: V_SPACING,
    },
    heading: {
        ...fonts.quicksandMedium14,
        color: colors.black,
        marginBottom: spacing.PRODUCT_DETAIL_V,
    },
    bottomsheetItem: {
        paddingHorizontal: V_SPACING,
    },
    closeIcon: {
        alignItems: 'flex-end',
    },
    productNameText: {
        ...fonts.quicksandMedium16,
        color: colors.black,
        paddingBottom: widthToDp(1),
        textAlign: 'center',
    },
    productPrice: {
        ...fonts.quicksandRegular16,
        color: colors.black,
        includeFontPadding: false,
        textAlign: 'center',
    },
    colorSection: {
        marginBottom: spacing.PRODUCT_DETAIL_V,
    },
    colorWrapper: {
        flexDirection: 'row',
    },
    colorHeadingText: {
        color: colors.black,
        ...fonts.quicksandMedium14,
    },
    selectedColorText: {
        ...fonts.quicksandRegular12,
        color: colors.black,
    },
    colors: {
        flexDirection: 'row',
        alignItems: 'center',
        marginTop: spacing.PRODUCT_DETAIL_V,
    },
    colorItem: {
        height: COLOR_CIRCLE_SIZE,
        width: COLOR_CIRCLE_SIZE,
        borderRadius: COLOR_CIRCLE_SIZE / 2,
        marginRight: Math.round(widthToDp(3.5)),
    },
    quantitySection: {
        marginTop: spacing.PRODUCT_DETAIL_V,
    },
    quantityButtonWrapper: {
        height: SIZE_BOX,
        width: SIZE_BOX,
        justifyContent: 'center',
        alignItems: 'center',
        marginVertical: spacing.PRODUCT_DETAIL_V,
    },
    quantityButton: {
        color: colors.black,
        ...fonts.quicksandMedium18,
    },
    sizeSection: {
        marginBottom: spacing.PRODUCT_DETAIL_V,
    },
    sizeWrapper: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    sizeItem: {
        height: SIZE_BOX,
        width: SIZE_BOX,
        borderRadius: SIZE_BOX_RADIUS,
        justifyContent: 'center',
        alignItems: 'center',
        marginRight: widthToDp(2),
        borderColor: colors.platinum,
        borderWidth: 1,
        marginVertical: spacing.PRODUCT_DETAIL_V,
    },
    sizeText: {
        ...fonts.quicksandRegular12,
        color: colors.black,
    },
});

const getDynamicColor = color =>
    StyleSheet.create({
        container: {
            backgroundColor: color ? color : 'transparent',
            opacity: 0.7,
            zIndex: 1,
        },
    });
