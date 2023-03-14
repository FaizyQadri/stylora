import {StyleSheet, Text, View} from 'react-native';
import React from 'react';
import DeliveryIcon from '@assets/svg/DeliveryIcon';
import SecurePaymentIcon from '@assets/svg/SecurePaymentIcon';
import EasyReturnIcon from '@assets/svg/EasyReturnIcon';
import spacing from '@constants/spacing';
import {heightToDp, widthToDp} from '@constants/Responsive';
import fonts from '@constants/fonts';
import colors from '@constants/colors';
import { useLocalization } from 'src/utils/hooks/useLocalization';

const ICON_SIZE = widthToDp(8);
const V_SPACING = heightToDp(3);

const BottomIcons = () => {
    // localization start
    const {t} = useLocalization();
    const screenName = 'Home';
     
    const iconProps = {height: ICON_SIZE, width: ICON_SIZE};
    return (
        <View style={styles.iconWrapper}>
            <View style={styles.btnWrapper}>
                <DeliveryIcon {...iconProps} />
                <Text style={styles.btnText}>{t(`${screenName}.onTimeDelivery`)}</Text>
            </View>
            <View style={styles.btnWrapper}>
                <SecurePaymentIcon {...iconProps} />
                <Text style={styles.btnText}>{t(`${screenName}.securePayment`)}</Text>
            </View>
            <View style={styles.btnWrapper}>
                <EasyReturnIcon {...iconProps} />
                <Text style={styles.btnText}>{t(`${screenName}.easyReturn`)}</Text>
            </View>
        </View>
    );
};

export default BottomIcons;

const styles = StyleSheet.create({
    iconWrapper: {
        flexDirection: 'row',
        paddingHorizontal: spacing.SIDE_SPACING,
        marginTop: heightToDp(1),
    },
    btnWrapper: {
        flex: 1,
        alignItems: 'center',
        marginTop: V_SPACING,
    },
    btnText: {
        ...fonts.quicksandRegular12,
        color: colors.black,
        marginTop: heightToDp(1),
    },
});
