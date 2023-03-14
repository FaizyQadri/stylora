import {StyleSheet} from 'react-native';
import React, {useCallback} from 'react';
import {FlatList} from 'react-native-gesture-handler';
import AddressCard from '../card/AddressCard';
import Empty from '@components/Empty/Empty';
import NoAddressFound from '@assets/svg/NoAddressFound';
import PropTypes from 'prop-types';
import {heightToDp} from '@constants/Responsive';
import Loader from '@components/Animation/Loader';
import staticimages from '@constants/staticimages';
import commonStyle from '@styles/commonStyle';
import {View} from 'react-native';
import {getSelectedAddress} from '@redux/slice/AddressSlice';
import {useSelector} from 'react-redux';
import size from '@constants/size';
import {useLocalization} from 'src/utils/hooks/useLocalization';
const BOTTOM_BUTTON_SPACING = heightToDp(3);
const EXTRA_SPACE = 10;
const PADDING_BOTTOM =
  size.PLUS_BUTTON_SIZE + BOTTOM_BUTTON_SPACING + EXTRA_SPACE;
export default function AddressList({
    data,
    onEndReached,
    finished,
    showDialogueBox,
    screenName,
}) {
    // localization start
    const {t} = useLocalization();
    const screen = 'SelectAddress';

    const isListEmpty = data?.length === 0;
    const selectedAddress = useSelector(getSelectedAddress);
    const renderItem = useCallback(
        ({item}) => {
            return (
                <AddressCard
                    setDefault={item.default_address}
                    addressDetails={item}
                    showDialogueBox={() => showDialogueBox(item.id)}
                    screenName={screenName}
                    hasSelectedAddress={!!screenName && item?.id === selectedAddress?.id}
                />
            );
        },
        [data, selectedAddress],
    );
    return (
        <FlatList
            data={data}
            style={styles.main}
            renderItem={renderItem}
            onEndReached={onEndReached}
            onEndReachedThreshold={0.5}
            ItemSeparatorComponent={() => <View style={styles.itemSeparator} />}
            showsVerticalScrollIndicator={false}
            keyExtractor={(_, i) => i.toString()}
            ListEmptyComponent={() => (
                <Empty image={NoAddressFound} text2={t(`${screen}.noAddress`)} />
            )}
            contentContainerStyle={[
                styles.contentContainerStyle,
                isListEmpty && styles.specificStyle,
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
}
AddressList.propTypes = {
    data: PropTypes.array,
    onEndReached: PropTypes.func,
    finished: PropTypes.bool,
    animation: PropTypes.string,
    showDialogueBox: PropTypes.func,
    screenName: PropTypes.any,
};
const styles = StyleSheet.create({
    columnWrapperStyle: {
        justifyContent: 'space-between',
    },
    specificStyle: {
        flexGrow: 1,
    },
    itemSeparator: {
        marginBottom: heightToDp(2),
    },
    main: {},
    contentContainerStyle: {
        paddingBottom: PADDING_BOTTOM,
    },
});
