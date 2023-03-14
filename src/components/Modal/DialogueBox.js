import {StyleSheet, Text, TouchableOpacity, View} from 'react-native';
import React from 'react';
import Modal from 'react-native-modal';
import colors from '@constants/colors';
import spacing from '@constants/spacing';
import fonts from '@constants/fonts';
import size from '@constants/size';
import {heightToDp} from '@constants/Responsive';
import PropTypes from 'prop-types';
import { useLocalization } from 'src/utils/hooks/useLocalization';

const DialogueBox = ({
    modalStyle,
    title,
    message,
    leftBtnText,
    rightBtnStyle,
    rightBtnText,
    titleStyle,
    messageTextStyle,
    showTitle = true,
    showMessage = true,
    onDangerButton,
    onCancelButton,
    isVisible,
    onClose,
    animationIn,
    animationOut,
    focusLeft = true,
    focusRight = false,
}) => {
    // localization start
    const {t} = useLocalization();
    const screenName = 'DialogueBox';
     
    return (
        <Modal
            useNativeDriver
            useNativeDriverForBackdrop
            animationIn={animationIn || 'slideInUp'}
            animationOut={animationOut || 'slideOutDown'}
            style={[styles.modal, modalStyle]}
            onBackButtonPress={onClose}
            onBackdropPress={onClose}
            isVisible={isVisible}>
            <View style={styles.dialougeCard}>
                <View style={[styles.textWrapper]}>
                    {showTitle && (
                        <Text style={[styles.title, titleStyle]}>{title}</Text>
                    )}
                    {showMessage && (
                        <Text style={[styles.messageText, messageTextStyle]}>
                            {message}
                        </Text>
                    )}
                </View>
                <View style={[styles.btnRowContainer]}>
                    <TouchableOpacity
                        onPress={onCancelButton}
                        style={[
                            styles.commonBtnStyle,
                            focusLeft
                                ? styles.focusedStyle
                                : styles.outOfFocusedStyle,
                        ]}>
                        <Text
                            style={[
                                styles.commonBtnText,
                                focusLeft
                                    ? styles.focusedText
                                    : styles.outOfFocusedText,
                            ]}>
                            {leftBtnText || t(`${screenName}.cancel`)}
                        </Text>
                    </TouchableOpacity>
                    <View style={[styles.separator]} />
                    <TouchableOpacity
                        onPress={onDangerButton}
                        style={[
                            styles.commonBtnStyle,
                            focusRight
                                ? styles.focusedStyle
                                : styles.outOfFocusedStyle,
                            rightBtnStyle,
                        ]}>
                        <Text
                            style={[
                                styles.commonBtnText,
                                focusRight
                                    ? styles.focusedText
                                    : styles.outOfFocusedText,
                            ]}>
                            {rightBtnText || t(`${screenName}.delete`)}
                        </Text>
                    </TouchableOpacity>
                </View>
            </View>
        </Modal>
    );
};
DialogueBox.propTypes = {
    modalStyle: PropTypes.object,
    rightBtnStyle: PropTypes.object,
    rightBtnText: PropTypes.string,
    title: PropTypes.string,
    message: PropTypes.string,
    leftBtnText: PropTypes.string,
    titleStyle: PropTypes.object,
    messageTextStyle: PropTypes.object,
    showTitle: PropTypes.bool,
    showMessage: PropTypes.bool,
    onDangerButton: PropTypes.func,
    onCancelButton: PropTypes.func,
    isVisible: PropTypes.bool,
    onClose: PropTypes.func,
    animationIn: PropTypes.string,
    animationOut: PropTypes.string,
    focusLeft: PropTypes.bool,
    focusRight: PropTypes.bool,
};
export default DialogueBox;

const styles = StyleSheet.create({
    modal: {
        margin: 0,
    },
    dialougeCard: {
        marginHorizontal: spacing.SIDE_SPACING * 2,
        borderRadius: size.DIALOUGE_BOX_BORDER_RADIUS,
        overflow: 'hidden',
        backgroundColor: colors.white,
        shadowColor: '#000',
        shadowOffset: {
            width: 0,
            height: 2,
        },
        shadowOpacity: 0.25,
        shadowRadius: 3.84,
        elevation: 5,
    },
    title: {
        color: colors.black,
        ...fonts.quicksandBold16,
        paddingVertical: spacing.DIALOGUE_BOX_V_SPACING,
        textAlign: 'center',
    },
    btnRowContainer: {
        flexDirection: 'row',
        borderTopColor: colors.platinum,
        borderTopWidth: 1,
    },
    commonBtnStyle: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        paddingVertical: heightToDp(2),
        backgroundColor: colors.black,
    },
    commonBtnText: {
        color: colors.white,
        ...fonts.quicksandMedium16,
    },
    separator: {
        width: 1,
        backgroundColor: colors.platinum,
        height: '100%',
    },

    messageText: {
        color: colors.black,
        ...fonts.quicksandRegular16,
        marginBottom: spacing.DIALOGUE_BOX_V_SPACING,
        textAlign: 'center',
    },
    textWrapper: {
        backgroundColor: colors.white,
        paddingHorizontal: spacing.SIDE_SPACING,
    },
    focusedStyle: {
        backgroundColor: colors.black,
    },
    outOfFocusedStyle: {
        backgroundColor: colors.white,
    },
    focusedText: {
        color: colors.white,
    },
    outOfFocusedText: {
        color: colors.black,
    },
});
