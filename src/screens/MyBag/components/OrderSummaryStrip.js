import {StyleSheet, Text, View} from 'react-native';
import React from 'react';
import fonts from '@constants/fonts';
import colors from '@constants/colors';
import spacing from '@constants/spacing';
import {heightToDp, widthToDp} from '@constants/Responsive';
import Truck from '@assets/svg/Truck';
import {useLocalization} from 'src/utils/hooks/useLocalization';

const OrderSummaryStrip = () => {
    // localization start
    const {t} = useLocalization();
    const screenName = 'MyBag';

    return (
        <View style={styles.wrapper}>
            <View style={styles.container}>
                <Truck />
                <Text style={styles.titleText}>{t(`${screenName}.congrats`)}</Text>
            </View>
            <View style={styles.bgProvider} />
        </View>
    );
};

export default OrderSummaryStrip;

const styles = StyleSheet.create({
    wrapper: {
        paddingBottom: spacing.MY_BAG_ITEM_V_SPACING,
    },
    container: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingHorizontal: spacing.SIDE_SPACING,
        paddingVertical: heightToDp(2),
    },
    titleText: {
        ...fonts.quicksandRegular12,
        color: colors.black,
        marginLeft:widthToDp(2)
    },
    icon: {
        marginTop: heightToDp(0.5),
    },
    amountTextWrapper: {
        flex: 1,
        alignItems: 'flex-end',
    },
    amountText: {
        ...fonts.quicksandBold16,
        color: colors.black,
        includeFontPadding: false,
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
});
