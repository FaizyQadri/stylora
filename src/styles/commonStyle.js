import colors from '@constants/colors';
import size from '@constants/size';
import spacing from '@constants/spacing';
import {StyleSheet} from 'react-native';

const commonStyle = StyleSheet.create({
    root: {
        flex: 1,
        backgroundColor: colors.white,
    },
    main: {
        flexGrow: 1,
        paddingHorizontal: 20,
        backgroundColor: colors.white,
        justifyContent: 'center',
        alignItems: 'center',
        alignContent: 'center',
        flexDirection: 'column',
    },
    absoluteWrapper: {
        width: '100%',
        position: 'absolute',
        bottom: 0,
        // height: BTN_HEIGHT,
        // borderWidth:1,
        justifyContent: 'center',
        alignItems: 'center',
        paddingHorizontal: spacing.SIDE_SPACING,
    },
    listFooterLoaderContainer: {
        flex: 0,
    },
    listFooterLoader: {
        width: size.LIST_FOOTER_LOADER_SIZE,
        height: size.LIST_FOOTER_LOADER_SIZE,
    },
    elevatedContainer: {
        shadowColor: colors.black,
        shadowOffset: {
            width: 0,
            height: 2,
        },
        shadowOpacity: 0.25,
        shadowRadius: 3.84,
        elevation: 5,
    },
    iconContainer: {
        position: 'absolute',
        bottom: '5%',
        right: '5%',
        height: size.CIRCLE_ICON_WRAPPER,
        width: size.CIRCLE_ICON_WRAPPER,
        borderRadius: size.CIRCLE_ICON_WRAPPER / 2,
        backgroundColor: colors.white,
        justifyContent: 'center',
        alignItems: 'center',
        shadowColor: '#000',
        shadowOffset: {
            width: 0,
            height: 2,
        },
        shadowOpacity: 0.25,
        shadowRadius: 3.84,
        elevation: 5,
    },
    handleIndicatorStyle: {
        width: 0,
        height: 0,
    },
});

export default commonStyle;
