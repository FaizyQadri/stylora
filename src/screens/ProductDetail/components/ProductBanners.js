import {FlatList, StyleSheet, TouchableOpacity, View} from 'react-native';
import React, {memo, useCallback, useRef, useState} from 'react';
import {widthToDp} from '@constants/Responsive';
import spacing from '@constants/spacing';
import HeartIcon from '@assets/svg/HeartIcon';
import colors from '@constants/colors';
import ItemIndicator from '@components/Animation/ItemIndicator';
import PropTypes from 'prop-types';
import FastImage from 'react-native-fast-image';
import commonStyle from '@styles/commonStyle';
import {TouchableWithoutFeedback} from 'react-native';
import {useNavigation} from '@react-navigation/native';
import {useLocalization} from 'src/utils/hooks/useLocalization';

const BANNER_WIDTH = widthToDp(100) - spacing.SIDE_SPACING * 2;
const BANNER_BORDER_RADIUS = widthToDp(0);
const INDICATOR_WIDTH = widthToDp(6);

const ProductBanners = ({
    images,
    showWishListButton,
    inUserWishList,
    onHeartToggle,
}) => {
    // localization start
    const {t} = useLocalization();
    const common = 'Common';

    const navigation = useNavigation();
    const [activeIndex, setActiveIndex] = useState(0);
    const itemVisiblePercentThreshold = useRef(90).current;
    const onViewableItemsChanged = useRef(({viewableItems}) => {
        if (viewableItems.length === 0) return;
        setActiveIndex(viewableItems[0].index);
    }).current;

    function takeMeToProductSlider() {
        navigation.navigate('Slider', {activeIndex, images});
    }
    const renderItem = useCallback(
        ({item: image}) => {
            return (
                <TouchableWithoutFeedback onPress={takeMeToProductSlider}>
                    <View style={styles.bannerWrapper}>
                        <FastImage
                            style={styles.banner}
                            source={{uri: image}}
                            resizeMode={FastImage.resizeMode.cover}
                        />
                    </View>
                </TouchableWithoutFeedback>
            );
        },
        [activeIndex],
    );
    return (
        <View style={styles.container}>
            <View>
                <FlatList
                    renderItem={renderItem}
                    data={images}
                    horizontal
                    showsHorizontalScrollIndicator={false}
                    contentContainerStyle={styles.contentContainerStyle}
                    snapToInterval={BANNER_WIDTH}
                    viewabilityConfig={{itemVisiblePercentThreshold}}
                    onViewableItemsChanged={onViewableItemsChanged}
                />
                {showWishListButton && (
                    <TouchableOpacity
                        onPress={onHeartToggle}
                        style={[commonStyle.iconContainer]}>
                        <HeartIcon
                            width={'50%'}
                            height={'50%'}
                            color={inUserWishList ? colors.red : t(`${common}.none`)}
                            stroke={inUserWishList ? colors.white : colors.black}
                        />
                    </TouchableOpacity>
                )}
            </View>
            <ItemIndicator
                data={images}
                activeIndex={activeIndex}
                itemStyle={styles.itemStyle}
            />
        </View>
    );
};

ProductBanners.propTypes = {
    images: PropTypes.array,
    showWishListButton: PropTypes.bool,
    inUserWishList: PropTypes.bool,
    onHeartToggle: PropTypes.func,
};

export default memo(ProductBanners);

const styles = StyleSheet.create({
    container: {
        paddingHorizontal: spacing.SIDE_SPACING,
    },
    contentContainerStyle: {},
    bannerWrapper: {
        width: BANNER_WIDTH,
        justifyContent: 'center',
        alignItems: 'center',
        borderRadius: BANNER_BORDER_RADIUS,
        overflow: 'hidden',
        aspectRatio: 0.7,
    },
    banner: {
        height: '100%',
        width: '100%',
        resizeMode: 'stretch',
    },

    itemStyle: {
        width: INDICATOR_WIDTH,
    },
});
