import {StyleSheet, Text, View} from 'react-native';
import React from 'react';
import colors from '@constants/colors';
import {heightToDp, widthToDp} from '@constants/Responsive';
import spacing from '@constants/spacing';
import Clothes from '@assets/svg/Clothes';
import fonts from '@constants/fonts';
import {useLocalization} from 'src/utils/hooks/useLocalization';
const VERTICAL_SPACING = heightToDp(1.5);
const ICON_SIZE = widthToDp(5);

const TopBar = () => {
    // localization start
    const {t} = useLocalization();
    const screenName = 'Categories';

    return (
        <View style={styles.container}>
            <View style={styles.contentContainer}>
                <Clothes height={ICON_SIZE} width={ICON_SIZE} style={styles.icon} />
                <Text style={styles.title}>{t(`${screenName}.moreProducts`)}</Text>
            </View>
            <View style={styles.strip} />
        </View>
    );
};

export default TopBar;

const styles = StyleSheet.create({
    container: {
        width: '100%',
    },
    strip: {
        backgroundColor: colors.yellow,
        position: 'absolute',
        width: '100%',
        height: '100%',
        top: 0,
        bottom: 0,
        left: 0,
        right: 0,
        zIndex: -1,
        opacity: 0.2,
    },
    contentContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        paddingVertical: VERTICAL_SPACING,
        paddingHorizontal: spacing.SIDE_SPACING,
    },
    title: {
        ...fonts.quicksandRegular12,
        color: colors.black,
    },
    icon: {
        marginHorizontal: widthToDp(2),
    },
});
