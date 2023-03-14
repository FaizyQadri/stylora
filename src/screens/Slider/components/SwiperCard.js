import {StyleSheet, TouchableNativeFeedback, View} from 'react-native';
import React from 'react';
import PropTypes from 'prop-types';
import FastImage from 'react-native-fast-image';
import size from '@constants/size';
import colors from '@constants/colors';

const SwiperCard = ({image, changeSelectedImage, selected, index}) => {
    const onSelectImage = () => changeSelectedImage(index);
    return (
        <TouchableNativeFeedback onPress={onSelectImage}>
            <View
                style={[
                    styles.container,
                    selected && styles.selectedImageStyle,
                ]}>
                <FastImage
                    source={{
                        uri: image,
                    }}
                    style={styles.image}
                    resizeMode={'stretch'}
                />
            </View>
        </TouchableNativeFeedback>
    );
};

export default SwiperCard;
SwiperCard.propTypes = {
    image: PropTypes.string,
    changeSelectedImage: PropTypes.func,
    selected: PropTypes.bool,
    index: PropTypes.number,
};
const styles = StyleSheet.create({
    image: {
        width: '100%',
        height: '100%',
    },
    container: {
        width: size.SLIDER_IMAGE_WIDTH,
        height: undefined,
        aspectRatio: 1,
    },
    selectedImageStyle: {
        borderWidth: 1,
        shadowColor: '#000',
        shadowOffset: {
            width: 0,
            height: 2,
        },
        shadowOpacity: 0.25,
        shadowRadius: 3.84,
        elevation: 5,
        backgroundColor:colors.white
        
    },
});
