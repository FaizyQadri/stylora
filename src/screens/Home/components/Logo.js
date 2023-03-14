// import Yaduz from '@assets/svg/Yaduz';
import colors from '@constants/colors';
import fonts from '@constants/fonts';
import size from '@constants/size';
import staticimages from '@constants/staticimages';
import React from 'react';
import {View, Text, StyleSheet, Image} from 'react-native';
import {useLocalization} from 'src/utils/hooks/useLocalization';
import {checkPlatform} from 'src/helpers/utility';

const Logo = () => {
    // localization start
    const {t} = useLocalization();
    const screenName = 'Home';

    return (
        <View style={styles.wrapper}>
            {/* <Yaduz height={size.YADUZ_LOGO} width={size.YADUZ_LOGO} /> */}
            <Image
                style={styles.image}
                source={staticimages.logo}
                resizeMode={'center'}
            />
            <Text style={styles.text}>{t(`${screenName}.logoHeading`)}</Text>
        </View>
    );
};

const styles = StyleSheet.create({
    wrapper: {
        flexDirection: 'row',
        alignItems: 'flex-end',
        justifyContent: 'center',
    // marginVertical:heightToDp(1)
    },
    text: {
        ...fonts.quicksandMedium14,
        color: colors.black,
    },
    image: {
        height: size.YADUZ_LOGO,
        width: size.YADUZ_LOGO,
    },
});

export default Logo;
