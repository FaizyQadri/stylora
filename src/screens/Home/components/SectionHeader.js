import colors from '@constants/colors';
import fonts from '@constants/fonts';
import spacing from '@constants/spacing';
import React from 'react';
import {View, Text, StyleSheet, TouchableOpacity} from 'react-native';
import PropTypes from 'prop-types';
import {useLocalization} from 'src/utils/hooks/useLocalization';

const SectionHeader = ({title, subtitle, onPress, showSeeAllButton}) => {
    // localization start
    const {t} = useLocalization();
    const screenName = 'Home';

    return (
        <View style={styles.wrapper}>
            <View style={styles.titleContainer}>
                <Text style={styles.heading}>{title}</Text>
                {!!subtitle && <Text style={styles.subHeading}>{subtitle}</Text>}
            </View>
            {showSeeAllButton && (
                <TouchableOpacity style={styles.seeAllBtn} onPress={onPress}>
                    <Text style={styles.seeAllText}>{t(`${screenName}.seeAll`)}</Text>
                </TouchableOpacity>
            )}
        </View>
    );
};
SectionHeader.propTypes = {
    title: PropTypes.string,
    subtitle: PropTypes.string,
    onPress: PropTypes.func,
    showSeeAllButton: PropTypes.bool,
};
const styles = StyleSheet.create({
    wrapper: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingHorizontal: spacing.SIDE_SPACING,
        paddingBottom: spacing.SECTION_HEADER_V,
    },
    titleContainer: {},
    heading: {
        ...fonts.quicksandBold16,
        color: colors.black,
    },
    subHeading: {
        ...fonts.quicksandRegular14,
        color: colors.black,
    },
    seeAllText: {
        ...fonts.quicksandRegular14,
        color: colors.black,
    },
    seeAllBtn: {},
});

export default SectionHeader;
