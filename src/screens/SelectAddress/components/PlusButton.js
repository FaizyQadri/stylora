import { StyleSheet, Text, View, TouchableNativeFeedback } from 'react-native';
import React from 'react';
import PropTypes from 'prop-types';
import colors from '@constants/colors';
import { heightToDp, widthToDp } from '@constants/Responsive';
import size from '@constants/size';
import fonts from '@constants/fonts';

const PlusButton = ({ onAddAddress }) => {
    return (
        <View style={styles.absoluteWrapper}>
            <TouchableNativeFeedback
                onPress={onAddAddress}
                useForeground
                background={TouchableNativeFeedback.Ripple(
                    colors.antiFlashWhite,
                    true,
                )}>
                <View style={styles.elevatedContainer}>
                    <Text style={styles.addButton}>{'+'}</Text>
                </View>
            </TouchableNativeFeedback>
        </View>
    );
};
PlusButton.propTypes = {
    onAddAddress: PropTypes.func,
};


const styles = StyleSheet.create({
    addButton: {
        color: colors.white,
        ...fonts.quicksandMedium33,
        textAlignVertical:'center',
        marginTop:-9
    },
    absoluteWrapper: {
        position: 'absolute',
        bottom: heightToDp(3),
        right: widthToDp(5),
        zIndex: 1,
        alignSelf: 'flex-end',
        justifyContent: 'center',
        alignContent: 'center',
    },
    elevatedContainer: {
        shadowColor: '#000',
        shadowOffset: {
            width: 0,
            height: 2,
        },
        shadowOpacity: 0.25,
        shadowRadius: 3.84,
        elevation: 2,
        backgroundColor: colors.black,
        height: size.PLUS_BUTTON_SIZE,
        width: size.PLUS_BUTTON_SIZE,
        borderRadius: size.PLUS_BUTTON_SIZE / 2,
        overflow: 'hidden',
        alignItems: 'center',
        justifyContent:'center'
    },
});
export default PlusButton;
