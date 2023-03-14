import {StyleSheet, TouchableOpacity} from 'react-native';
import React from 'react';
import PropTypes from 'prop-types';
import colors from '@constants/colors';
import size from '@constants/size';
import FastImage from 'react-native-fast-image';

const AllBrandsCard = ({image, onBrandClick}) => {
    return (
        <TouchableOpacity style={[styles.card]} onPress={onBrandClick}>
            <FastImage
                source={{uri: image}}
                style={styles.image}
                resizeMode={'center'}
            />
        </TouchableOpacity>
    );
};
AllBrandsCard.propTypes = {
    image: PropTypes.string,
    onBrandClick: PropTypes.func,
};
export default AllBrandsCard;

const styles = StyleSheet.create({
    card: {
        flex: 0.47,
        aspectRatio: 1.8,
        borderColor: colors.black,
        borderWidth: 1,
        justifyContent: 'center',
        alignItems: 'center',
        borderRadius: size.ALL_BRANDS_CARD_BORDER_RADIUS,
        overflow: 'hidden',
    },
    image: {
        width: '60%',
        aspectRatio: 1,
        borderRadius: size.ALL_BRANDS_CARD_BORDER_RADIUS,
    },
});
