import {FlatList, StyleSheet, View} from 'react-native';
import React, {useCallback, useContext} from 'react';
import PropTypes from 'prop-types';
import colors from '@constants/colors';
import CategoriesCard from './CategoriesCard';
import spacing from '@constants/spacing';
import BottomTabContext from 'src/context/BottomTabContext';
import Loader from '@components/Animation/Loader';
import staticimages from '@constants/staticimages';
import {useLoader} from 'src/utils/hooks/useLoader';
import size from '@constants/size';
import {heightToDp} from '@constants/Responsive';
import Empty from '@components/Empty/Empty';
import WishlistEmpty from '@assets/svg/WishlistEmpty';
import { useLocalization } from 'src/utils/hooks/useLocalization';

const CategoriesList = props => {
    // localization start
    const {t} = useLocalization();
    const screenName = 'Categories';


    const [categoryLoader] = useLoader('categories');
    // eslint-disable-next-line react/prop-types
    const {index} = props.route.params;
    const {tabs, onRefresh} = useContext(BottomTabContext);
    const renderItem = useCallback(
        ({item}) => {
            const sub_category_name =
                item.sub_category_name instanceof Array &&
                item.sub_category_name?.length > 0
                    ? item.sub_category_name?.join(' , ')
                    : '';
            return (
                <CategoriesCard
                    category_name={item.category_name}
                    category_id={item.id}
                    subCategoryName={sub_category_name}
                />
            );
        },
        [tabs],
    );
    const showLoader = categoryLoader && !tabs[index]?.categories;
    const showListSection = tabs[index]?.categories;
    const refreshing = categoryLoader && !!tabs[index]?.categories;
    const data = tabs[index]?.categories || [];
    const isDataEmpty = data?.length < 1;
    return (
        <View style={styles.container}>
            {showLoader && <Loader lottieSource={staticimages.loader3} />}
            {showListSection && (
                <FlatList
                    data={data}
                    renderItem={renderItem}
                    onRefresh={onRefresh}
                    refreshing={refreshing}
                    ItemSeparatorComponent={() => (
                        <View style={styles.separator} />
                    )}
                    contentContainerStyle={[
                        styles.contentContainerStyle,
                        isDataEmpty && styles.listEmptyContainerStyle,
                    ]}
                    showsVerticalScrollIndicator={false}
                    ListEmptyComponent={
                        <Empty
                            image={WishlistEmpty}
                            text1={t(`${screenName}.noCategories`)}
                        />
                    }
                />
            )}
        </View>
    );
};
CategoriesList.propTypes = {
    props: PropTypes.object,
};
export default CategoriesList;

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: colors.white,
        paddingHorizontal: spacing.SIDE_SPACING,
        paddingVertical: heightToDp(1),
    },
    separator: {
        borderBottomWidth: 0.4,
        borderBottomColor: colors.platinum,
    },
    contentContainerStyle: {
        paddingHorizontal: spacing.SIDE_SPACING,
        backgroundColor: colors.lotion,
        borderRadius: size.CATEGORIES_BORDER_RADIUS,
    },
    listEmptyContainerStyle: {
        flexGrow: 1,
        backgroundColor: colors.white,
    },
});
