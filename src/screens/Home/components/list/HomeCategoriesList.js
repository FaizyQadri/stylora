import size from '@constants/size';
import spacing from '@constants/spacing';
import React, {useCallback} from 'react';
import {FlatList, StyleSheet, View} from 'react-native';
import HomeCategoriesCard from '../card/HomeCategoriesCard';
import PropTypes from 'prop-types';
import {useNavigation} from '@react-navigation/native';

const HomeCategoriesList = ({data}) => {
    const navigation = useNavigation();
    const onCategories = useCallback(
        category => navigation.navigate('Categories', {category}),
        [],
    );
    const renderItem = useCallback(
        ({item: category}) => (
            <HomeCategoriesCard
                category_name={category.super_category_name}
                category_image={category.super_category_image}
                onCategories={() => onCategories(category)}
            />
        ),
        [data],
    );
    return (
        <View>
            <FlatList
                data={data}
                renderItem={renderItem}
                contentContainerStyle={styles.contentContainerStyle}
                horizontal
                showsHorizontalScrollIndicator={false}
                ItemSeparatorComponent={() => (
                    <View style={styles.itemSeparatorStyle} />
                )}
                decelerationRate={'fast'}
                snapToInterval={
                    (size.HOME_CATEGORY_CARD_WIDTH +
                        spacing.HOME_CATEGORY_ITEM_SPACING) *
                    3
                }
                keyExtractor={item => `_key${item.id}`}
                showsVerticalScrollIndicator={false}
            />
        </View>
    );
};

const styles = StyleSheet.create({
    contentContainerStyle: {
        paddingHorizontal: spacing.SIDE_SPACING,
        paddingVertical: spacing.HOME_CATEGORY_V,
    },
    itemSeparatorStyle: {
        marginRight: spacing.HOME_CATEGORY_ITEM_SPACING,
    },
});

HomeCategoriesList.propTypes = {
    data: PropTypes.array,
};

export default HomeCategoriesList;
