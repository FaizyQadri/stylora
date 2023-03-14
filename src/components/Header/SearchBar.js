import Search from '@assets/svg/Search';
import colors from '@constants/colors';
import fonts from '@constants/fonts';
import size from '@constants/size';
import spacing from '@constants/spacing';
import React from 'react';
import {View, StyleSheet, TextInput} from 'react-native';
import PropTypes from 'prop-types';
import {checkPlatform} from 'src/helpers/utility';

const SearchBar = ({
    editable = true,
    placeholder = '',
    placeholderTextColor = colors.black,
}) => {
    return (
        <View style={styles.container}>
            <Search
                height={size.SEARCH_ICON}
                width={size.SEARCH_ICON}
                style={styles.icon}
            />
            <TextInput
                pointerEvents={() => checkPlatform('none', 'box')}
                style={styles.textInput}
                placeholder={placeholder}
                editable={editable}
                placeholderTextColor={placeholderTextColor}
            />
        </View>
    );
};

SearchBar.propTypes = {
    editable: PropTypes.bool,
    placeholder: PropTypes.string,
    placeholderTextColor: PropTypes.string,
};

const styles = StyleSheet.create({
    container: {
        flexDirection: 'row',
        height: size.HOME_SEARCH_BAR,
        alignItems: 'center',
        backgroundColor: colors.antiFlashWhite,
        paddingHorizontal: size.SEARCH_PADDING,
        marginHorizontal: spacing.SIDE_SPACING,
        borderRadius: size.SEARCH_BORDER_RADIUS,
    },
    textInput: {
        flex: 1,
        padding: 0,
        paddingLeft: size.SEARCH_ICON + size.SEARCH_PADDING,
        ...fonts.quicksandRegular12,
        height: '100%',
        color: colors.black,
    },
    icon: {
        position: 'absolute',
        left: size.SEARCH_PADDING,
    },
});

export default SearchBar;
