import { StyleSheet, View } from 'react-native';
import React, { useCallback, useState, useEffect } from 'react';
import commonStyle from '@styles/commonStyle';
import SwiperCard from '@screens/Slider/components/SwiperCard';
import { height as SCREEN_HEIGHT, width as SCREEN_WIDTH, heightToDp, widthToDp } from '@constants/Responsive';
import spacing from '@constants/spacing';
import { useRef } from 'react';
import size from '@constants/size';
import SliderHeader from './components/SliderHeader';
import Animated, {
    useAnimatedStyle,
    useSharedValue,
    withSpring,
    withTiming,
} from 'react-native-reanimated';
import { Gesture, GestureDetector } from 'react-native-gesture-handler';

const Image_Width = SCREEN_WIDTH - heightToDp(4);
const Image_Height = SCREEN_HEIGHT - (size.SLIDER_IMAGE_WIDTH + widthToDp(8) + heightToDp(4) + widthToDp(3) + heightToDp(6));

const Slider = props => {
    const flatlistref = useRef();
    const move = useSharedValue({ x: 0, y: 0 });
    const pinchImage = useSharedValue(1);
    const focalXY = useSharedValue({
        x: 0,
        y: 0
    });

    const tapScale = useSharedValue({
        x: 0,
        y: 0
    });
    const width = useSharedValue(widthToDp(12));
    // eslint-disable-next-line react/prop-types
    const { activeIndex = 0, images = [] } = props.route.params;
    const [selectedIndex, setSelectedIndex] = useState(activeIndex);
    const changeSelectedImage = index => setSelectedIndex(index);
    const renderItem = useCallback(
        ({ item, index }) => {
            const selected = index === selectedIndex;
            return (
                <SwiperCard
                    image={item}
                    changeSelectedImage={changeSelectedImage}
                    selected={selected}
                    index={index}
                />
            );
        },
        [selectedIndex],
    );

    const setInitialScroll = () => {
        flatlistref.current?.scrollToOffset({
            offset: (size.SLIDER_IMAGE_WIDTH + widthToDp(3)) * activeIndex,
            animated: true,
        });
    };

    const panGesture = Gesture.Pan()
        // .onBegin((e) => {
        //     console.log(e, 'on begin');
        // })
        // .onStart((e) => {
        //     console.log(e, 'on start');
        // })
        .onUpdate(e => {
            move.value = { x: e.translationX, y: e.translationY };
        })
        .onEnd(() => {
            move.value = {
                x: 0,
                y: 0
            };
        });

    // const doubleTap = Gesture.Tap()
    //     .numberOfTaps(2)
    //     .onStart((e) => {
    //         tapScale.value = {
    //             x: 100,
    //             y: 100
    //         };
    //         console.log(e, 'ondouble tap');
    //     });

    const pinchGesture = Gesture.Pinch()
        .onUpdate(e => {
            pinchImage.value = e.scale;
            focalXY.value = {
                x: e.focalX,
                y: e.focalY
            };
        })
        .onEnd(() => {
            pinchImage.value = withTiming(1);
            // focalXY.value = {
            //     x: 0,
            //     y: 0
            // };
        });

    const composed = Gesture.Race(
        Gesture.Simultaneous(
            panGesture,
            pinchGesture
        )
    );

    const panAnimatedStyle = useAnimatedStyle(() => {
        if (focalXY.value.x <= 0 || focalXY.value.y <= 0) {
            return {
                transform: [
                    {
                        scale: withSpring(pinchImage.value)
                    }
                ]
            };
        }
        return {
            transform: [
                { translateX: move.value.x },
                { translateY: move.value.y },
                { translateX: focalXY.value.x },
                { translateY: focalXY.value.y },
                { translateX: -Image_Width / 2 },
                { translateY: -Image_Height / 2 },
                { scale: pinchImage.value },
                { translateX: -focalXY.value.x },
                { translateY: -focalXY.value.y },
                { translateX: Image_Width / 2 },
                { translateY: Image_Height / 2 }
            ],
        };
    });


    const tapAnimatedStyle = useAnimatedStyle(() => {
        return {
            transform: [
                { scaleX: tapScale.value.x },
                { scaleY: tapScale.value.y },
            ]
        };
    });

    const hideSwipeCard = useAnimatedStyle(() => {
        const isDisplay = pinchImage.value > 1;
        return {
            display: isDisplay ? 'none' : 'flex',
        };
    });

    const animatedWidth = useAnimatedStyle(() => {
        return {
            paddingHorizontal: width.value,
        };
    });

    useEffect(() => {
        setInitialScroll();
    }, []);

    return (
        <View style={commonStyle.root}>
            <Animated.View style={[hideSwipeCard]}>
                <SliderHeader />
            </Animated.View>

            <View style={styles.bigImageWrapper}>
                <GestureDetector gesture={composed}>
                    {/* <Animated.View style={{ flex: 1 }}> */}
                    <Animated.Image
                        source={{
                            uri: images[selectedIndex],
                        }}
                        style={[styles.prodImage, panAnimatedStyle, tapAnimatedStyle]}
                        resizeMode={'stretch'}
                    />
                    {/* <Animated.View style={[styles.focalPoint, focalPointStyle]} />
                    </Animated.View> */}
                </GestureDetector>
            </View>
            <View style={styles.sliderWrapper}>
                <Animated.FlatList
                    style={[hideSwipeCard]}
                    ref={flatlistref}
                    data={images}
                    renderItem={renderItem}
                    horizontal
                    showsHorizontalScrollIndicator={false}
                    contentContainerStyle={styles.contentContainerStyle}
                    ItemSeparatorComponent={
                        <Animated.View style={[styles.itemSeparator, animatedWidth]} />
                    }
                />
            </View>
        </View>
    );
};

export default Slider;

const styles = StyleSheet.create({
    sliderWrapper: {},
    bigImageWrapper: {
        flex: 1,
        paddingHorizontal: spacing.SIDE_SPACING,
        marginTop: heightToDp(2),
    },
    prodImage: {
        width: Image_Width,
        height: Image_Height,
    },
    contentContainerStyle: {
        justifyContent: 'center',
        alignItems: 'center',
        marginVertical: heightToDp(2),
        paddingHorizontal: spacing.SIDE_SPACING,
    },
    itemSeparator: {
        width: widthToDp(3),
    },
    // focalPoint: {
    //     ...StyleSheet.absoluteFillObject,
    //     width: 20,
    //     height: 20,
    //     backgroundColor: 'blue',
    //     borderRadius: 10,
    // },
});