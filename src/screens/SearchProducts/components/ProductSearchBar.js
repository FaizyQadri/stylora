import {
    StyleSheet,
    TextInput,
    TouchableWithoutFeedback,
    View,
} from 'react-native';
import React, {useState} from 'react';
import ProductSearchResult from './ProductSearchResult';
import spacing from '@constants/spacing';
import Search from '@assets/svg/Search';
import size from '@constants/size';
import XIcon from '@assets/svg/XIcon';
import {heightToDp, widthToDp} from '@constants/Responsive';
import colors from '@constants/colors';
import fonts from '@constants/fonts';
import PropTypes from 'prop-types';
import {useLocalization} from 'src/utils/hooks/useLocalization';
const ProductSearchBar = ({
    value,
    onChangeText,
    onXButton,
    recentSearched,
    onDeleteRecentSearch,
    onSearchItem,
}) => {
    // localization start
    const {t} = useLocalization();
    const screenName = 'SearchProducts';

    const [focused, setFocused] = useState(false);
    const onFocus = () => setFocused(true);
    const onBlur = () => setFocused(false);
    return (
        <View style={styles.container}>
            <View style={styles.rowContainer}>
                <View style={styles.iconWrapper}>
                    <Search width={'50%'} height={'50%'} />
                </View>
                <View style={styles.rightRow}>
                    <TextInput
                        placeholder={t(`${screenName}.search`)}
                        style={styles.textInput}
                        onFocus={onFocus}
                        onBlur={onBlur}
                        value={value}
                        onChangeText={onChangeText}
                        placeholderTextColor={colors.black}
                    />
                    <TouchableWithoutFeedback onPress={onXButton}>
                        <View style={styles.iconWrapper}>
                            <XIcon width={'70%'} height={'70%'} />
                        </View>
                    </TouchableWithoutFeedback>
                    <View style={[styles.indicatorLine, focused && styles.active]} />
                </View>
            </View>
            <ProductSearchResult
                onFocus={onFocus}
                onBlur={onBlur}
                focused={focused}
                recentSearched={recentSearched}
                onXButton={onXButton}
                onDeleteRecentSearch={onDeleteRecentSearch}
                onSearchItem={onSearchItem}
            />
        </View>
    );
};
ProductSearchBar.propTypes = {
    value: PropTypes.string,
    onChangeText: PropTypes.func,
    onXButton: PropTypes.func,
    recentSearched: PropTypes.array,
    onClearAll: PropTypes.func,
    onDeleteRecentSearch: PropTypes.func,
    onSearchItem: PropTypes.func,
};
export default ProductSearchBar;

const styles = StyleSheet.create({
    container: {
        paddingHorizontal: spacing.SIDE_SPACING,
        marginBottom: heightToDp(2),
    },
    iconWrapper: {
        width: size.BUTTON_ICON_SIZE,
        height: size.BUTTON_ICON_SIZE,
        justifyContent: 'center',
        alignItems: 'center',
    },
    rowContainer: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    textInput: {
        padding: 0,
        height: size.PRODUCT_SEARCH_BAR_HEIGHT,
        flex: 1,
        marginHorizontal: widthToDp(2),
        ...fonts.quicksandRegular14,
        color: colors.black,
        includeFontPadding: false,
    },
    rightRow: {
        flex: 1,
        flexDirection: 'row',
        alignItems: 'center',
    },
    indicatorLine: {
        position: 'absolute',
        bottom: 0,
        width: '100%',
        height: 0.5,
        backgroundColor: colors.black,
    },
    active: {
        height: 0.8,
    },
});
