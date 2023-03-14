import colors from '@constants/colors';
import fonts from '@constants/fonts';
import {StyleSheet, } from 'react-native';
const styles = StyleSheet.create({
    dropdownButton: {
        alignItems:'center',
        justifyContent:'space-between',
        // overflow: 'hidden',
        borderColor:colors.grey,
        borderWidth:1,
    },
    searchViewStyle: {
        height: 50,
        paddingHorizontal: 0,
    },
    dropdownButtonText: {
        flex: 1,
        color:colors.grey,
        ...fonts.quicksandRegular14,
        includeFontPadding:false,
        textAlign: 'center',
        marginHorizontal: 8,
    },
    dropdownCustomizedButtonParent: {
        flex: 1,
        overflow: 'hidden',
    },
    //////////////////////////////////////
    dropdownOverlay: {
        width: '100%',
        height: '100%',
        backgroundColor: 'rgba(0,0,0,0)',
    },
    dropdownOverlayView: {
        backgroundColor: 'white',
    },
    dropdownActivityIndicatorView: {
        width: '100%',
        height: '100%',
        justifyContent: 'center',
        alignItems: 'center',
    },
    //////////////////////////////////////
    dropdownRow: {
        flex: 1,
        height: 50,
        flexDirection: 'row',
        justifyContent: 'center',
        alignItems: 'center',
        borderBottomColor: colors.grey,
        borderBottomWidth: 1,
    },
    dropdownRowText: {
        flex: 1,
        color:colors.grey,
        ...fonts.quicksandRegular14,
        includeFontPadding:false,
        textAlign: 'center',
        marginHorizontal: 8,
    },
    dropdownCustomizedRowParent: {
        flex: 1,
        overflow: 'hidden',
    },
    //////////////////////////////////////
    shadow: {
        shadowColor:colors.grey,
        shadowOffset: {width: 0, height: 6},
        shadowOpacity: 0.1,
        shadowRadius: 10,
        elevation: 10,
    },
});

export default styles;