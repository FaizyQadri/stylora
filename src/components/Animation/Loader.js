import React, {memo} from 'react';
import {View, StyleSheet} from 'react-native';
import Lottie from 'lottie-react-native';
import {widthToDp} from '@constants/Responsive';
import staticimages from '@constants/staticimages';
import PropTypes from 'prop-types';
import colors from '@constants/colors';
import LoaderWrapper from '@components/LoaderWrapper';

const SIZE = widthToDp(30);

const Loader = ({
    containerStyle,
    animatedLoaderStyle,
    lottieSource = staticimages.loader1,
    wrapperType = 'none',
    modalStyle = {},
    rootWrapperStyle = {},
    isVisible = true,
}) => {
    return (
        <LoaderWrapper
            wrapperType={wrapperType}
            modalStyle={modalStyle}
            isVisible={isVisible}
            rootWrapperStyle={rootWrapperStyle}>
            <View style={[styles.container, containerStyle]}>
                <Lottie
                    source={lottieSource}
                    autoPlay
                    loop
                    style={[styles.lottie, animatedLoaderStyle]}
                    useNativeLooping
                />
            </View>
        </LoaderWrapper>
    );
};
Loader.propTypes = {
    containerStyle: PropTypes.object,
    animatedLoaderStyle: PropTypes.object,
    lottieSource: PropTypes.object,
    wrapperType: PropTypes.string,
    modalStyle: PropTypes.object,
    rootWrapperStyle: PropTypes.object,
    isVisible: PropTypes.bool,
};
const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: colors.white,
        width: '100%',
    },
    lottie: {
        width: SIZE,
        height: SIZE,
    },
});
export default memo(
    Loader,
    (prevProps, nextPrevProps) =>
        prevProps.isVisible === nextPrevProps.isVisible,
);
