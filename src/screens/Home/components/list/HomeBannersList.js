import ItemIndicator from '@components/Animation/ItemIndicator';
import size from '@constants/size';
import spacing from '@constants/spacing';
import React, {useCallback, useRef, useState} from 'react';
import {View, FlatList, StyleSheet} from 'react-native';
import HomeBannersCard from '../card/HomeBannersCard';
import PropTypes from 'prop-types';

const HomeBannersList = ({data}) => {
    const flatListRef = useRef(null);
    const itemVisiblePercentThreshold = useRef(90).current;
    const [activeIndex, setActiveIndex] = useState(0);
    const renderItem = useCallback(
        ({item}) => <HomeBannersCard image={item.banner_image} />,
        [data],
    );
    const onViewableItemsChanged = useRef(({viewableItems}) => {
        if (viewableItems.length === 0) return;
        setActiveIndex(viewableItems[0].index);
    }).current;
    return (
        <View>
            <FlatList
                ref={flatListRef}
                data={data}
                renderItem={renderItem}
                contentContainerStyle={styles.contentContainerStyle}
                horizontal
                showsHorizontalScrollIndicator={false}
                ItemSeparatorComponent={() => (
                    <View style={styles.itemSeparatorStyle} />
                )}
                viewabilityConfig={{
                    itemVisiblePercentThreshold: itemVisiblePercentThreshold,
                }}
                decelerationRate={'fast'}
                snapToInterval={size.HOME_BANNER_WIDTH + spacing.HOME_SECTION_H}
                onViewableItemsChanged={onViewableItemsChanged}
                keyExtractor={item => `_key${item.id}`}
            />
            <ItemIndicator activeIndex={activeIndex} data={data} />
        </View>
    );
};

const styles = StyleSheet.create({
    contentContainerStyle: {
        paddingHorizontal: spacing.HOME_SECTION_H,
        paddingVertical: spacing.HOME_CATEGORY_V,
    },
    itemSeparatorStyle: {
        marginRight: spacing.HOME_SECTION_H,
    },
});

HomeBannersList.propTypes = {
    data: PropTypes.array,
};

export default HomeBannersList;
