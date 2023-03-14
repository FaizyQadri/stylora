import {StyleSheet, Text, View} from 'react-native';
import React from 'react';
import fonts from '@constants/fonts';
import colors from '@constants/colors';
import spacing from '@constants/spacing';
import { useLocalization } from 'src/utils/hooks/useLocalization';

const Title = () => {
    // localization start
    const {t} = useLocalization();
    const screenName = 'ProductDetail';
 
    return (
        <View style={styles.container}>
            <Text style={styles.title}>{t(`${screenName}.youMayLike`)}</Text>
        </View>
    );
};

export default Title;

const styles = StyleSheet.create({
    container: {
        marginVertical: spacing.PRODUCT_DETAIL_V,
        paddingBottom: spacing.PRODUCT_DETAIL_V,
    },
    title: {
        ...fonts.quicksandBold16,
        color: colors.black,
    },
});
