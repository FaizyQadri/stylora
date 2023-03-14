import {StyleSheet, Text, View} from 'react-native';
import React from 'react';
import spacing from '@constants/spacing';
import colors from '@constants/colors';
import fonts from '@constants/fonts';
import {heightToDp, widthToDp} from '@constants/Responsive';
import PropTypes from 'prop-types';
import commonStyle from '@styles/commonStyle';
import CustomButton from '@button/CustomButton';

const Empty = ({text1, text2, image, button}) => {
    return (
        <View style={styles.contentWrapper}>
            <View>{image && image()}</View>
            <View style={styles.textWrapper}>
                {!!text1 && (
                    <Text style={styles.emptyWishlistText}>{text1}</Text>
                )}
                {!!text2 && (
                    <View style={styles.text2Wrapper}>
                        <Text style={styles.exploreText}>{text2}</Text>
                    </View>
                )}
            </View>
            <View>
                {button && (
                    <View style={[commonStyle.absoluteWrapper]}>
                        <CustomButton title={'Browse'} />
                    </View>
                )}
            </View>
        </View>
    );
};

Empty.propTypes = {
    text1: PropTypes.string,
    text2: PropTypes.string,
    image: PropTypes.func,
    button: PropTypes.bool,
};

const styles = StyleSheet.create({
    contentWrapper: {
        paddingHorizontal: spacing.SIDE_SPACING,
        justifyContent: 'center',
        alignItems: 'center',
        flex: 1,
        backgroundColor: colors.white,
    },
    emptyWishlistText: {
        color: colors.black,
        ...fonts.quicksandMedium14,
        marginBottom: widthToDp(2),
        textAlign: 'center',
    },
    exploreText: {
        color: colors.grey,
        ...fonts.quicksandMedium14,
        textAlign: 'center',
        textAlignVertical: 'center',
    },
    textWrapper: {
        marginTop: heightToDp(2),
        width: '100%',
        alignItems: 'center',
    },
    text2Wrapper: {
        justifyContent: 'center',
        alignItems: 'center',
    },
});
export default Empty;
