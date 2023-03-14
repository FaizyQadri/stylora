import size from '@constants/size';
import spacing from '@constants/spacing';
import React, {memo, useCallback} from 'react';
import {View, FlatList, StyleSheet} from 'react-native';
import SectionCard from '../card/SectionCard';
import PropTypes from 'prop-types';
const SectionList = ({data}) => {
    const renderItem = useCallback(
        ({item}) => {
            const disable = item.clickable === '1' ? false : true;
            return (
                <SectionCard
                    image={item.collection_image}
                    disable={disable}
                    collections_id={item.id}
                    title={item.title}
                />
            );
        },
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
                    size.HOME_SECTION_CARD_WIDTH + spacing.HOME_SECTION_H
                }
                showsVerticalScrollIndicator={false}
            />
        </View>
    );
};
SectionList.propTypes = {
    data: PropTypes.array,
};
const styles = StyleSheet.create({
    contentContainerStyle: {
        padding: spacing.HOME_SECTION_H,
    },
    itemSeparatorStyle: {
        marginRight: spacing.HOME_SECTION_H,
    },
});

export default memo(SectionList);
