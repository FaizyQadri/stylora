import {FlatList, StyleSheet, Text, View} from 'react-native';
import React from 'react';
import PropTypes from 'prop-types';
import {heightToDp, widthToDp} from '@constants/Responsive';
import colors from '@constants/colors';
import {size} from 'lodash';
import fonts from '@constants/fonts';
import SearchedItem from './SearchedItem';
import {TouchableOpacity} from 'react-native';
import {useLocalization} from 'src/utils/hooks/useLocalization';
export default function ProductSearchResult({
    recentSearched,
    onXButton,
    onDeleteRecentSearch,
    onSearchItem,
}) {
    // localization start
    const {t} = useLocalization();
    const screenName = 'SearchProducts';

    const renderItem = ({item, index}) => {
        return (
            <SearchedItem
                value={item}
                id={index}
                onDeleteRecentSearch={onDeleteRecentSearch}
                onSearchItem={onSearchItem}
            />
        );
    };
    return (
        <React.Fragment>
            <FlatList
                style={styles.container}
                data={recentSearched}
                renderItem={renderItem}
                showsVerticalScrollIndicator={false}
                ListHeaderComponent={() => {
                    return (
                        recentSearched?.length > 0 && (
                            <View style={styles.recentSearch}>
                                <Text style={styles.recentSearchTxt}>
                                    {t(`${screenName}.recentSerach`)}
                                </Text>
                                <TouchableOpacity
                                    style={styles.clearAll}
                                    onPress={() => onXButton('clearAll')}>
                                    <Text style={styles.recentSearchTxt}>
                                        {t(`${screenName}.clearAll`)}
                                    </Text>
                                </TouchableOpacity>
                            </View>
                        )
                    );
                }}
            />
        </React.Fragment>
    );
}

ProductSearchResult.propTypes = {
    recentSearched: PropTypes.array,
    onXButton: PropTypes.func,
    focused: PropTypes.bool,
    onClearAll: PropTypes.func,
    onDeleteRecentSearch: PropTypes.func,
    onSearchItem: PropTypes.func,
};

const styles = StyleSheet.create({
    container: {
    // paddingHorizontal: spacing.SIDE_SPACING,
        marginBottom: heightToDp(2),
        // backgroundColor: 'orange',
        height: size.PRODUCT_SEARCH_BAR_HEIGHT,
    },
    recentSearch: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        marginVertical: heightToDp(2),
    },
    clearAll: {
        padding: widthToDp(1),
    },
    recentSearchTxt: {
        ...fonts.quicksandMedium14,
        color: colors.black,
        includeFontPadding: false,
    },
});
