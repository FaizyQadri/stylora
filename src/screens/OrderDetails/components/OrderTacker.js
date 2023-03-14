import { StyleSheet, Text, View } from 'react-native';
import React, { useEffect, useRef } from 'react';
import colors from '@constants/colors';
import fonts from '@constants/fonts';
import { heightToDp, widthToDp } from '@constants/Responsive';
// import Truck from '@assets/svg/Truck';
import spacing from '@constants/spacing';
import Animated, {
    Easing,
    useAnimatedStyle,
    useSharedValue,
    withDelay,
    withTiming,
} from 'react-native-reanimated';
import Truck2 from '@assets/svg/Truck2';
import PropTypes from 'prop-types';
import { useLocalization } from 'src/utils/hooks/useLocalization';

const BAR_HIEGHT = heightToDp(0.5);
const TRACKER_CONTAINER_WIDTH = widthToDp(73);
const DOT_SIZE = widthToDp(3.5);
const TRUCK_SIZE = heightToDp(3.5);
const TRUCK_STOP = widthToDp(3.5);
const TRUCK_STOP2 = widthToDp(1);

const OrderTacker = ({ order_status }) => {
    // localization start
    const { t } = useLocalization();
    const screenName = 'OrderDetails';

    const itemIndexes = {
        Pending: 0,
        Processing: 1,
        'Out For Delivery': 2,
        Delivered: 3,
        Cancelled: 0,
    };

    const STATUS = [
        t(`${screenName}.order_track_status.created`),
        t(`${screenName}.order_track_status.dispatched`),
        t(`${screenName}.order_track_status.on_the_way`),
        t(`${screenName}.order_track_status.delivered`),
    ];
    const coordinates = STATUS.map((_, i) => (TRACKER_CONTAINER_WIDTH / 3) * i);
    const width = useRef(useSharedValue(0)).current;

    const animatedStyle = useAnimatedStyle(() => {
        return {
            width: width.value + TRUCK_SIZE - TRUCK_STOP,
        };
    }, []);

    const moveToNextStop = () => {
        if (!order_status) return;
        width.value = withDelay(
            1000,
            withTiming(coordinates[itemIndexes[order_status]], {
                duration: 3000,
                easing: Easing.linear,
            }),
        );
    };

    const animatedTruckStyle = useAnimatedStyle(() => {
        return {
            transform: [{ translateX: width.value - TRUCK_STOP + TRUCK_STOP2 }],
        };
    }, []);

    const dotStyle = i =>
        useAnimatedStyle(() => {
            return {
                backgroundColor:
                    width.value >= coordinates[i] ? colors.green : colors.platinum,
            };
        }, [i]);

    useEffect(() => {
        moveToNextStop();
    }, []);

    return (
        <View style={styles.rootWrapper}>
            <View style={styles.wrapper}>
                <Animated.View style={[styles.truckWrapper, animatedTruckStyle]}>
                    {/* <Truck width={TRUCK_SIZE} height={TRUCK_SIZE}/> */}
                    <Truck2 width={TRUCK_SIZE} height={TRUCK_SIZE} {...{ fill :'#fff' }} />
                </Animated.View>
                <View style={styles.strip} />
                <Animated.View style={[styles.movableLineStyle, animatedStyle]} />
                <View style={styles.dotsWrapper}>
                    {STATUS.map((val, i) => {
                        return (
                            <Animated.View
                                key={i}
                                style={[styles.dots, getPosition(i).itemStyle, dotStyle(i)]}
                            />
                        );
                    })}
                    {STATUS.map((val, i) => {
                        return (
                            <Text
                                ellipsizeMode='tail'
                                key={i}
                                style={[styles.statusText, getPosition(i).itemStyle]}>
                                {val}
                            </Text>
                        );
                    })}
                </View>
            </View>
        </View>
    );
};

OrderTacker.propTypes = {
    order_status: PropTypes.string,
};

export default OrderTacker;

const styles = StyleSheet.create({
    rootWrapper: {
        margin: spacing.SIDE_SPACING,
        marginTop: heightToDp(2),
        marginLeft: heightToDp(1),
    },
    wrapper: {
        margin: spacing.SIDE_SPACING,
        justifyContent: 'center',
    },
    dotsWrapper: {
        position: 'absolute',
        flexDirection: 'row',
        width: TRACKER_CONTAINER_WIDTH,
        alignItems: 'center',
    },
    dots: {
        width: DOT_SIZE,
        height: DOT_SIZE,
        borderRadius: DOT_SIZE / 2,
        position: 'absolute',
        zIndex: 2,
    },
    statusText: {
        color: colors.black,
        ...fonts.quicksandRegular11,
        textAlign: 'center',
        paddingTop: heightToDp(5),
        left: widthToDp(-5.5),
        position: 'absolute',
        flex: 1,
    },
    truckWrapper: {
        position: 'absolute',
        paddingBottom: DOT_SIZE + heightToDp(3),
        left: 0,
    },
    strip: {
        backgroundColor: colors.platinum,
        height: BAR_HIEGHT,
        width: TRACKER_CONTAINER_WIDTH,
    },
    movableLineStyle: {
        width: 0,
        height: BAR_HIEGHT,
        backgroundColor: colors.green,
        position: 'absolute',
        zIndex: 1,
    },
});

const getPosition = index =>
    StyleSheet.create({
        itemStyle: {
            margin: (TRACKER_CONTAINER_WIDTH / 3) * index,
            // margin: (TRACKER_CONTAINER_WIDTH / 3) * index,
        },
    });
