import size from '@constants/size';
import React from 'react';
import {StyleSheet, TouchableOpacity} from 'react-native';
import PropTypes from 'prop-types';
import FastImage from 'react-native-fast-image';
import colors from '@constants/colors';
import {useNavigation} from '@react-navigation/native';
import {checkPlatform} from 'src/helpers/utility';

const BrandsCard = ({image, brand_id, brand_name}) => {
    const navigation = useNavigation();
    const onBrandClick = () =>
        navigation.navigate('Products', {
            addFormData: {brand_id},
            heading: brand_name,
        });
    return (
        <TouchableOpacity
            style={[styles.container]}
            onPress={onBrandClick}
            activeOpacity={0.6}>
            <FastImage
                style={styles.brandImage}
                source={{uri: image}}
                resizeMode={checkPlatform(
                    FastImage.resizeMode.stretch,
                    FastImage.resizeMode.center,
                )}
            />
        </TouchableOpacity>
    );
};
BrandsCard.propTypes = {
    image: PropTypes.string,
    brand_id: PropTypes.number,
    brand_name: PropTypes.string,
};
const styles = StyleSheet.create({
    container: {
        flex: 0.3,
        aspectRatio: 1.9,
        justifyContent: 'center',
        borderRadius: size.HOME_BRAND_BORDER_RADIUS,
        alignItems: 'center',
        borderColor: colors.black,
        borderWidth: 0.9,
        overflow: 'hidden',
    },
    brandImage: {
        width: '80%',
        height: '80%',
    },
});

export default BrandsCard;
