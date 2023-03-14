import {StyleSheet, Text, View} from 'react-native';
import React from 'react';
import spacing from '@constants/spacing';
import fonts from '@constants/fonts';
import colors from '@constants/colors';
import {widthToDp} from '@constants/Responsive';
import PropTypes from 'prop-types';
import {useLocalization} from 'src/utils/hooks/useLocalization';

export default function BagItems({nosOfProducts}) {
    // localization start
    const {t} = useLocalization();
    const common = 'Common';

    return (
        <View style={styles.main}>
            <Text style={styles.headerText}>
                {`${t(`${common}.bagItems`)}(${nosOfProducts} ${t(`${common}.items`)})`}
            </Text>
        </View>
    );
}

BagItems.propTypes = {
    nosOfProducts: PropTypes.string,
};

const styles = StyleSheet.create({
    main: {
        paddingHorizontal: spacing.SIDE_SPACING,
        marginBottom: widthToDp(2),
    },
    headerText: {
        ...fonts.quicksandBold16,
        color: colors.black,
    },
});
