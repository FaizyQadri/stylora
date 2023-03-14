import colors from '@constants/colors';
import size from '@constants/size';
import React from 'react';
import {View, StyleSheet} from 'react-native';
import PropTypes from 'prop-types';
import FastImage from 'react-native-fast-image';
import commonStyle from '@styles/commonStyle';

const HomeBannersCard = ({image}) => {
    return (
        <View style={[styles.container, commonStyle.elevatedContainer]}>
            <FastImage
                style={styles.bannerImage}
                source={{uri: image}}
                resizeMode={FastImage.resizeMode.cover}
            />
        </View>
    );
};
HomeBannersCard.propTypes = {
    image: PropTypes.string,
};
const styles = StyleSheet.create({
    container: {
        width: size.HOME_BANNER_WIDTH,
        height: size.HOME_BANNER_HEIGHT,
        borderRadius: size.HOME_BANNER_BORDER_RADIUS,
        backgroundColor: colors.white,
    },
    bannerImage: {
        width: '100%',
        height: '100%',
        borderRadius: size.HOME_BANNER_BORDER_RADIUS,
    },
});

HomeBannersCard.propTypes = {
    banner_image: PropTypes.string,
};

export default HomeBannersCard;
