import spacing from '@constants/spacing';
import React, {useCallback} from 'react';
import {View, FlatList, StyleSheet} from 'react-native';
import BrandsCard from '../card/BrandsCard';
import SectionHeader from '../SectionHeader';
import PropTypes from 'prop-types';
import {useNavigation} from '@react-navigation/native';
import colors from '@constants/colors';
import {useLocalization} from 'src/utils/hooks/useLocalization';

const BrandsList = ({data, showSeeAllButton}) => {
    // localization start
    const {t} = useLocalization();
    const screenName = 'Home';

    const navigation = useNavigation();
    const onSeeAllBrands = () => {
        navigation.navigate('Brands');
    };
    const renderItem = useCallback(
        ({item}) => {
            return (
                <React.Fragment>
                    {item ? (
                        <BrandsCard
                            image={item?.brand_image}
                            brand_id={item?.id}
                            brand_name={item?.name}
                        />
                    ) : (
                        <View style={styles.emptyView} />
                    )}
                </React.Fragment>
            );
        },
        [data],
    );
    return (
        <View style={styles.brandContainer}>
            <FlatList
                data={data}
                renderItem={renderItem}
                numColumns={3}
                columnWrapperStyle={styles.columnWrapperStyle}
                contentContainerStyle={styles.contentContainerStyle}
                showsVerticalScrollIndicator={false}
                ListHeaderComponent={() => (
                    <SectionHeader
                        title={t(`${screenName}.brands`)}
                        subtitle={t(`${screenName}.exploreBrands`)}
                        onPress={onSeeAllBrands}
                        showSeeAllButton={showSeeAllButton}
                    />
                )}
            />
        </View>
    );
};
BrandsList.propTypes = {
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
    },
    brandContainer: {
        backgroundColor: colors.lotion,
        paddingVertical: spacing.SECTION_HEADER_V,
        marginVertical: spacing.SECTION_HEADER_V,
    },
});

export default BrandsList;
