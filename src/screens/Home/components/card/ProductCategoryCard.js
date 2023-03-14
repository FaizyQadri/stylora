import colors from '@constants/colors';
import fonts from '@constants/fonts';
import {widthToDp} from '@constants/Responsive';
import size from '@constants/size';
import FastImage from 'react-native-fast-image';
import React, {memo} from 'react';
import {View, StyleSheet, Text, TouchableOpacity} from 'react-native';
import PropTypes from 'prop-types';
import {useNavigation} from '@react-navigation/native';

const ProductCategoryCard = ({name, image, category_id}) => {
    const navigation = useNavigation();
    const onCategory = () =>
        navigation.navigate('Products', {
            addFormData: {category_id},
            heading: name,
        });
    return (
        <TouchableOpacity style={styles.container} onPress={onCategory}>
            <FastImage
                style={styles.image}
                source={{uri: image}}
                resizeMode={FastImage.resizeMode.cover}
            />
            <View style={styles.wrapper}>
                <View style={styles.bg} />
                <Text style={styles.categoryText}>{name}</Text>
            </View>
        </TouchableOpacity>
    );
};
ProductCategoryCard.propTypes = {
    name: PropTypes.string,
    image: PropTypes.string,
    category_id: PropTypes.number,
};
const styles = StyleSheet.create({
    container: {
        flex: 0.3,
        aspectRatio: 0.8,
        borderRadius: size.PRODUCT_CARD_BORDER_RADIUS,
        overflow: 'hidden',
        justifyContent: 'flex-end',
        alignItems: 'center',
    },
    image: {
        width: '100%',
        height: '100%',
    },
    wrapper: {
        position: 'absolute',
        width: '100%',
        alignItems: 'center',
        backgroundColor: 'transparent',
    },
    categoryText: {
        ...fonts.quicksandMedium12,
        color: colors.black,
        padding: widthToDp(1),
        zIndex: 1,
    },
    bg: {
        backgroundColor: colors.white,
        opacity: 0.6,
        width: '100%',
        height: '100%',
        zIndex: -1,
        position: 'absolute',
    },
});

export default memo(ProductCategoryCard);
