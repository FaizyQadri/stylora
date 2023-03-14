import {StyleSheet, View} from 'react-native';
import React, {memo, useEffect, useRef} from 'react';
import {heightToDp, widthToDp} from '@constants/Responsive';
import colors from '@constants/colors';
import * as Animatable from 'react-native-animatable';
import PropTypes from 'prop-types';

const ITEM_WIDTH = Math.round(widthToDp(8.5));
const ITEM_HEIGHT = Math.round(heightToDp(0.63));
const ITEM_SPACING = Math.round(widthToDp(1));
const ITEM_BORDER_RADIUS = Math.round(widthToDp(10));
const ItemIndicator = ({activeIndex = 0, data = [], itemStyle = {}}) => {
    const viewRef = useRef({}).current;

    useEffect(() => {
        viewRef[activeIndex]?.swing();
    }, [activeIndex]);
    return (
        <View style={styles.container}>
            {data.map((_, index) => {
                return (
                    <Animatable.View
                        useNativeDriver
                        animation={'swing'}
                        key={index}
                        ref={ref => (viewRef[index] = ref)}
                        // delay={index * 500}
                        style={[
                            styles.item,
                            index === activeIndex ? styles.activeItem : styles.inactiveItem,
                            itemStyle,
                        ]}
                    />
                );
            })}
        </View>
    );
};
ItemIndicator.propTypes = {
    activeIndex: PropTypes.number,
    data: PropTypes.array,
    itemStyle: PropTypes.object,
};
export default memo(ItemIndicator);

const styles = StyleSheet.create({
    container: {
        alignItems: 'center',
        flexDirection: 'row',
        justifyContent: 'center',
        paddingVertical: Math.round(heightToDp(1)),
    },
    item: {
        width: ITEM_WIDTH,
        height: ITEM_HEIGHT,
        marginRight: ITEM_SPACING,
        borderRadius: ITEM_BORDER_RADIUS,
    },
    activeItem: {
        backgroundColor: colors.black,
    },
    inactiveItem: {
        backgroundColor: colors.platinum,
    },
});
