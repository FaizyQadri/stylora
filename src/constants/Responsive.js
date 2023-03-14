import {Dimensions, PixelRatio} from 'react-native';
export const {height, width} = Dimensions.get('window');

export const widthToDp = value =>
    PixelRatio.roundToNearestPixel(width * value) / 100;

export const heightToDp = value =>
    PixelRatio.roundToNearestPixel(height * value) / 100;
