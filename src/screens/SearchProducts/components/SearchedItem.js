import {Image, StyleSheet, Text, TouchableOpacity, View} from 'react-native';
import React from 'react';
import colors from '@constants/colors';
import size from '@constants/size';
import staticimages from '@constants/staticimages';
import {heightToDp, widthToDp} from '@constants/Responsive';
import fonts from '@constants/fonts';
import PropTypes from 'prop-types';
import XIcon from '@assets/svg/XIcon';

const SearchedItem = ({value, id, onDeleteRecentSearch, onSearchItem}) => {
    return (
        <View style={styles.container}>
            <TouchableOpacity
                style={styles.rowContainer}
                onPress={() => onSearchItem(value)}>
                <View style={styles.rightRow}>
                    <View style={styles.iconWrapper}>
                        <Image
                            source={staticimages.recentIcon}
                            style={styles.recentIcon}
                            resizeMethod={'auto'}
                            resizeMode="contain"
                        />
                    </View>
                    <Text style={styles.recentSearchText}>{value} </Text>
                    <TouchableOpacity
                        onPress={() => onDeleteRecentSearch(id)}
                        style={styles.iconWrapper}>
                        <XIcon width={widthToDp(3)} height={heightToDp(2.4)} />
                    </TouchableOpacity>
                    <View style={[styles.indicatorLine]} />
                </View>
            </TouchableOpacity>
        </View>
    );
};

SearchedItem.propTypes = {
    value: PropTypes.string,
    id: PropTypes.number,
    onDeleteRecentSearch: PropTypes.func,
    onSearchItem: PropTypes.func,
};

export default SearchedItem;

const styles = StyleSheet.create({
    container: {},
    rowContainer: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    rightRow: {
        flex: 1,
        flexDirection: 'row',
        alignItems: 'center',
        marginVertical: widthToDp(1.5),
    },
    iconWrapper: {
        width: size.BUTTON_ICON_SIZE,
        height: size.BUTTON_ICON_SIZE,
        justifyContent: 'center',
        alignItems: 'center',
        color: colors.black_ripple_color,
    },
    indicatorLine: {
        position: 'absolute',
        bottom: 0,
        width: '100%',
        height: 0.5,
        backgroundColor: colors.black_ripple_color,
    },
    recentSearchText: {
        flex: 1,
        // marginHorizontal: widthToDp(2),
        ...fonts.quicksandRegular14,
        color: colors.black,
    },
    recentIcon: {
        width: '50%',
        height: '50%',
    },
});
