import {FlatList, StyleSheet, View} from 'react-native';
import React, {useCallback} from 'react';
import PropTypes from 'prop-types';
import {heightToDp} from '@constants/Responsive';
import spacing from '@constants/spacing';
import AllBrandsCard from './AllBrandsCard';
import staticimages from '@constants/staticimages';
import commonStyle from '@styles/commonStyle';
import Loader from '@components/Animation/Loader';
import {useNavigation} from '@react-navigation/native';
import Empty from '@components/Empty/Empty';
import WishlistEmpty from '@assets/svg/WishlistEmpty';
import {useLocalization} from 'src/utils/hooks/useLocalization';

const AllBrandsList = ({
    data,
    finished,
    onEndReached,
    onRefresh,
    showLoader,
}) => {
    const {t} = useLocalization();
    const screenName = 'Brands';

    const navigation = useNavigation();
    const showEmptyComponent = data?.length < 1;
    const onBrandClick = useCallback(
        item => {
            navigation.navigate('Products', {
                addFormData: {brand_id: item.id},
                heading: item.name,
            });
        },
        [data],
    );
    const renderItem = useCallback(
        ({item}) => {
            const {brand_image = ''} = item;
            return (
                <AllBrandsCard
                    image={brand_image}
                    onBrandClick={() => onBrandClick(item)}
                />
            );
        },
        [data],
    );
    return (
        <FlatList
            data={data}
            renderItem={renderItem}
            numColumns={2}
            refreshing={showLoader}
            onRefresh={onRefresh}
            onEndReached={onEndReached}
            onEndReachedThreshold={0.5}
            columnWrapperStyle={styles.columnWrapperStyle}
            showsVerticalScrollIndicator={false}
            ListEmptyComponent={
                showEmptyComponent ? (
                    <Empty image={WishlistEmpty} text1={t(`${screenName}.noData`)} />
                ) : null
            }
            ItemSeparatorComponent={() => <View style={styles.itemSeparator} />}
            contentContainerStyle={[
                styles.contentContainerStyle,
                showEmptyComponent && {flexGrow: 1},
            ]}
            ListFooterComponent={() =>
                !finished && (
                    <Loader
                        lottieSource={staticimages.loader1}
                        containerStyle={commonStyle.listFooterLoaderContainer}
                        animatedLoaderStyle={commonStyle.listFooterLoader}
                    />
                )
            }
        />
    );
};
AllBrandsList.propTypes = {
    data: PropTypes.array,
    finished: PropTypes.bool,
    onEndReached: PropTypes.func,
    onRefresh: PropTypes.func,
    showLoader: PropTypes.bool,
};
export default AllBrandsList;

const styles = StyleSheet.create({
    columnWrapperStyle: {
        justifyContent: 'space-between',
    },
    contentContainerStyle: {
    // paddingVertical: Math.round(heightToDp(2)),
        paddingHorizontal: spacing.SIDE_SPACING,
        paddingVertical: Math.round(heightToDp(4)),
    },
    itemSeparator: {
        marginBottom: Math.round(heightToDp(4)),
    },
});
