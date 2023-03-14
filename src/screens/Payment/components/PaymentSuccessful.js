import {Modal, StyleSheet, Text, TouchableOpacity, View} from 'react-native';
import React from 'react';
import colors from '@constants/colors';
import PropTypes from 'prop-types';
import CustomButton from '@button/CustomButton';
import spacing from '@constants/spacing';
import fonts from '@constants/fonts';
import {heightToDp, widthToDp} from '@constants/Responsive';
import Lottie from 'lottie-react-native';
import XIcon from '@assets/svg/XIcon';
import {useNavigation} from '@react-navigation/native';
import staticimages from '@constants/staticimages';
import {useLocalization} from 'src/utils/hooks/useLocalization';

export default function PaymentSuccessful({
    visible,
    orderId,
    closeSuccessModal,
}) {
    // localization start
    const {t} = useLocalization();
    const screenName = 'Payment';

    const navigation = useNavigation();

    const onPress = () => {
        closeSuccessModal();
        navigation.replace('MyOrders');
    };

    return (
        <Modal visible={visible}>
            <View style={styles.root}>
                <TouchableOpacity onPress={onPress} style={styles.closeIcon}>
                    <XIcon />
                </TouchableOpacity>
                <View style={styles.successImageWrapper}>
                    <Lottie
                        source={staticimages.paymentSuccessful}
                        autoPlay
                        loop
                        style={[styles.lottie]}
                        useNativeLooping
                    />
                </View>
                <Text style={styles.successBoldText}>
                    {t(`${screenName}.congrats`)}
                </Text>
                <Text style={styles.orderText}>
                    {t(`${screenName}.orderSuccessfully`)}
                </Text>
                <View style={styles.orderIdWrapper}>
                    <Text style={styles.orderText}>{t(`${screenName}.orderId`)}</Text>
                    <Text style={styles.successBoldText}>{orderId ?? ''}</Text>
                </View>
            </View>
            <View style={styles.buttonWrapper}>
                <Text style={styles.moreDetailsText}>
                    {t(`${screenName}.forMoreDetails`)}
                </Text>
                <CustomButton title={t(`${screenName}.myOrders`)} onPress={onPress} />
            </View>
        </Modal>
    );
}

PaymentSuccessful.propTypes = {
    visible: PropTypes.bool,
    orderId: PropTypes.string,
    closeSuccessModal: PropTypes.func,
};

const styles = StyleSheet.create({
    root: {
        flex: 1,
        backgroundColor: colors.white,
        justifyContent: 'center',
        alignItems: 'center',
        paddingHorizontal: spacing.SIDE_SPACING,
    },
    successImageWrapper: {
        marginBottom: heightToDp(5),
    },
    closeIcon: {
        position: 'absolute',
        right: 0,
        top: 0,
        padding: spacing.SIDE_SPACING,
    },
    orderIdWrapper: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    orderText: {
        ...fonts.quicksandMedium14,
        color: colors.black,
        marginBottom: widthToDp(2),
    },
    successBoldText: {
        ...fonts.quicksandBold16,
        color: colors.black,
        marginBottom: widthToDp(2),
    },
    buttonWrapper: {
        alignItems: 'center',
    },
    moreDetailsText: {
        ...fonts.quicksandMedium14,
        color: colors.black,
    },
    lottie: {
        width: widthToDp(30),
        height: heightToDp(30),
    },
});
