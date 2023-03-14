import {StyleSheet, Text, View} from 'react-native';
import React, {useCallback} from 'react';
import fonts from '@constants/fonts';
import colors from '@constants/colors';
import spacing from '@constants/spacing';
import {heightToDp, widthToDp} from '@constants/Responsive';
import Filter from '@assets/svg/Filter';
import PropTypes from 'prop-types';
import {TouchableOpacity} from 'react-native';
import {useLocalization} from 'src/utils/hooks/useLocalization';

const ICON_SIZE = widthToDp(3);

const OrderSummary = ({openBottomSheetModal}) => {
    // localization start
    const {t} = useLocalization();
    const screenName = 'MyOrders';

    const openSortbyFilter = useCallback(() => {
        openBottomSheetModal('orderStatus');
    }, []);
    return (
        <View style={styles.wrapper}>
            <View style={styles.container}>
                <Text style={styles.titleText}>
                    {t(`${screenName}.myOrdersSummary`)}
                </Text>
                <TouchableOpacity onPress={openSortbyFilter} style={styles.filterIcon}>
                    <Filter width={ICON_SIZE} height={ICON_SIZE} style={styles.icon} />
                </TouchableOpacity>
            </View>
            <View style={styles.bgProvider} />
        </View>
    );
};

OrderSummary.propTypes = {
    openBottomSheetModal: PropTypes.func,
    orderStatusIndex: PropTypes.number,
    timeIndex: PropTypes.number,
    setOrderStatusIndex: PropTypes.func,
    setTimeIndex: PropTypes.func,
};

export default OrderSummary;

const styles = StyleSheet.create({
    wrapper: {
        paddingBottom: spacing.HOME_BRAND_V,
    },
    container: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingHorizontal: spacing.SIDE_SPACING,
        paddingVertical: heightToDp(2),
    },
    titleText: {
        ...fonts.quicksandRegular12,
        color: colors.black,
    },
    icon: {
        marginTop: heightToDp(0.5),
    },
    amountTextWrapper: {
        flex: 1,
        alignItems: 'flex-end',
    },
    amountText: {
        ...fonts.quicksandMedium14,
        color: colors.black,
    },
    bgProvider: {
        position: 'absolute',
        width: '100%',
        height: '100%',
        backgroundColor: colors.yellow,
        zIndex: -1,
        opacity: 0.2,
    // ...StyleSheet.absoluteFill,
    },
    filterIcon: {
        padding: widthToDp(1),
    },
});
