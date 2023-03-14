import {StyleSheet, Text, View} from 'react-native';
import Filter from '@assets/svg/Filter';
import React from 'react';
import spacing from '@constants/spacing';
import PropTypes from 'prop-types';
import Truck from '@assets/svg/Truck';
import fonts from '@constants/fonts';
import colors from '@constants/colors';
import {heightToDp, widthToDp} from '@constants/Responsive';
import DownWardArrow from '@assets/svg/DownWardArrow';

const ICON_SIZE = widthToDp(3);
const FilterHeader = ({
    title = '',
    status,
    textStyle,
    filterIcon = false,
    truck = false,
    downwardArrow = false,
    ...props
}) => {
    return (
        <>
            <View style={styles.wrapper} {...props}>
                <View style={styles.container}>
                    {truck && (
                        <Truck
                            width={ICON_SIZE}
                            height={ICON_SIZE}
                            style={styles.icon}
                        />
                    )}
                    <Text style={[styles.titleText, textStyle]}>{title}</Text>
                    {downwardArrow && (
                        <DownWardArrow
                            width={ICON_SIZE}
                            height={ICON_SIZE}
                            style={styles.icon}
                        />
                    )}
                    {status && <Text style={[textStyle]}>{status}</Text>}
                    {filterIcon && (
                        <Filter
                            width={ICON_SIZE}
                            height={ICON_SIZE}
                            style={styles.icon}
                        />
                    )}
                    {/* <View style={styles.amountTextWrapper}>
                        <Text style={styles.amountText}>{'Rs 3720'}</Text>
                    </View> */}
                </View>
                <View style={styles.bgProvider} />
            </View>

            {/* <View style={[styles.results]} {...props}>
                {truck && <Truck />}
                <Text style={[textStyle]}>{title}</Text>
                {status && <Text style={[textStyle]}>{status}</Text>}
                {filterIcon && <Filter />}
            </View> */}
        </>
    );
};

FilterHeader.propTypes = {
    title: PropTypes.string,
    status: PropTypes.string,
    textStyle: PropTypes.object,
    filterIcon: PropTypes.bool,
    truck: PropTypes.bool,
    downwardArrow: PropTypes.bool,
};
const styles = StyleSheet.create({
    wrapper: {},
    container: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingHorizontal: spacing.SIDE_SPACING,
        paddingVertical: heightToDp(2),
        justifyContent: 'space-between',
    },
    titleText: {
        ...fonts.quicksandMedium14,
        color: colors.black,
        marginRight: widthToDp(3),
    },
    icon: {
        marginTop: heightToDp(0.5),
    },
    amountTextWrapper: {
        flex: 1,
        alignItems: 'flex-end',
    },
    amountText: {
        ...fonts.quicksandMedium14,
        color: colors.black,
    },
    bgProvider: {
        position: 'absolute',
        width: '100%',
        height: '100%',
        backgroundColor: colors.yellow,
        zIndex: -1,
        opacity: 0.2,
        // ...StyleSheet.absoluteFill,
    },
});
export default FilterHeader;
