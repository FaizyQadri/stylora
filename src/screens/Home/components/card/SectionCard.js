import size from '@constants/size';
import React from 'react';
import {StyleSheet, TouchableOpacity} from 'react-native';
import PropTypes from 'prop-types';
import FastImage from 'react-native-fast-image';
import {useNavigation} from '@react-navigation/native';

const SectionCard = ({image, disable, collections_id, title}) => {
    const navigation = useNavigation();
    const onItemPress = () =>
        navigation.navigate('Products', {
            addFormData: {collections_id},
            heading: title,
        });
    return (
        <TouchableOpacity
            activeOpacity={disable ? 1 : 0.2}
            style={styles.container}
            onPress={onItemPress}
            disable={disable}>
            <FastImage
                style={styles.image}
                source={{uri: image}}
                resizeMode={FastImage.resizeMode.cover}
            />
        </TouchableOpacity>
    );
};
SectionCard.propTypes = {
    image: PropTypes.string,
    disable: PropTypes.bool,
    collections_id: PropTypes.number,
    title: PropTypes.string,
};
const styles = StyleSheet.create({
    container: {
        width: size.HOME_SECTION_CARD_WIDTH,
        overflow: 'hidden',
        borderRadius: size.HOME_SECTION_BORDER_RADIUS,
    },
    image: {
        width: '100%',
        height: size.HOME_SECTION_CARD_HEIGHT,
        borderRadius: size.HOME_SECTION_BORDER_RADIUS,
    },
});
export default SectionCard;
