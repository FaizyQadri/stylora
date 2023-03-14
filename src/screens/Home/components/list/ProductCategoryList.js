import spacing from '@constants/spacing';
import React, {useCallback} from 'react';
import {View, FlatList, StyleSheet} from 'react-native';
import ProductCategoryCard from '../card/ProductCategoryCard';
import SectionHeader from '../SectionHeader';
import PropTypes from 'prop-types';
import {useNavigation} from '@react-navigation/native';
import colors from '@constants/colors';
import {useLocalization} from 'src/utils/hooks/useLocalization';

const ProductCategoryList = ({data, showSeeAllButton}) => {
    // localization start
    const {t} = useLocalization();
    const screenName = 'Home';

    const navigation = useNavigation();
    const renderItem = useCallback(
        ({item}) =>
            item ? (
                <ProductCategoryCard
                    name={item?.category_name}
                    image={item?.category_image}
                    category_id={item?.id}
                />
            ) : (
                <View style={styles.emptyView} />
            ),
        [data],
    );
    const showAllCategories = useCallback(
        () => navigation.navigate('Categories'),
        [],
    );
    return (
        <View style={styles.container}>
            <FlatList
                data={data}
                renderItem={renderItem}
                numColumns={3}
                columnWrapperStyle={styles.columnWrapperStyle}
                contentContainerStyle={styles.contentContainerStyle}
                ListHeaderComponent={() => (
                    <SectionHeader
                        title={t(`${screenName}.popularCategories`)}
                        subtitle={t(`${screenName}.exploreCategory`)}
                        onPress={showAllCategories}
                        showSeeAllButton={showSeeAllButton}
                    />
                )}
                listKey={(item, index) => `_key${index.toString()}`}
                keyExtractor={item => `_key${item.id}`}
                showsVerticalScrollIndicator={false}
            />
        </View>
    );
};
ProductCategoryList.propTypes = {
    data: PropTypes.array,
    showSeeAllButton: PropTypes.bool,
};
const styles = StyleSheet.create({
    columnWrapperStyle: {
        justifyContent: 'space-between',
        paddingHorizontal: spacing.HOME_SECTION_H,
        paddingVertical: spacing.HOME_BRAND_V,
    },
    contentContainerStyle: {},
    emptyView: {
        flex: 0.3,
        aspectRatio: 0.8,
    },
    container: {
        backgroundColor: colors.lotion,
        paddingVertical: spacing.SECTION_HEADER_V,
        marginVertical: spacing.SECTION_HEADER_V,
    },
});
export default ProductCategoryList;
