import {
    StyleSheet,
    Text,
    View,
    TouchableOpacity,
    FlatList,
    ActivityIndicator,
    SafeAreaView,
} from 'react-native';
import React, {useEffect, useRef, useState} from 'react';
import RadioButton from '@components/Button/RadioButton';
import colors from '@constants/colors';
import fonts from '@constants/fonts';
import DropDownArrow from '@assets/svg/DropDownArrow';
import {heightToDp, widthToDp} from '@constants/Responsive';
import Modal from 'react-native-modal';
import * as Animatable from 'react-native-animatable';
import spacing from '@constants/spacing';
import {isExist} from './helpers/isExist';
import PropTypes from 'prop-types';
import Loader from '@components/Animation/Loader';
import staticimages from '@constants/staticimages';
import commonStyle from '@styles/commonStyle';
import BackArrow from '@assets/svg/BackArrow';
import { useLocalization } from 'src/utils/hooks/useLocalization';

const BTN_HEIGHT = heightToDp(6);
export default function DropDown({
    data,
    selectedState,
    onSelect = () => {},
    selectedIndex,
    setSelectedState,
    containerStyle,
    showErrorField = false,
    setSelectedIndex,
    finished,
    onEndReached,
    errorMessage = '',
    loader = false,
}) {
    // localization start
    const {t} = useLocalization();
    const screenName = 'AddAddress';

    const DropdownButton = useRef();
    const [visible, setVisible] = useState(false);
    // const rotateX = {transform: [{rotateX: visible ? '180deg' : '0deg'}]};

    const setDefault = index => {
        setSelectedState(data[index]);
        setSelectedIndex(index);
    };
    const onSelectItem = (item, index) => {
        setVisible(false);
        onSelect(item, index);
        setSelectedIndex(index);
    };

    // default value by index added or changed
    useEffect(() => {
    // defaultValueByIndex may be equals zero
        if (isExist(selectedIndex)) {
            if (data && isExist(data[selectedIndex])) {
                setDefault(selectedIndex);
            }
        }
    }, [selectedIndex]);

    const renderItem = ({item, index}) => {
        return (
            <TouchableOpacity
                activeOpacity={0.7}
                style={styles.dropDownContainer}
                onPress={() => onSelectItem(item, index)}>
                <RadioButton selected={index === selectedIndex} />
                <View style={styles.padding} />
                <Text style={styles.dropDownText}>{item.state_name}</Text>
            </TouchableOpacity>
        );
    };

    const renderDropDown = () => {
        return (
            <Modal
                useNativeDriver
                supportedOrientations={['portrait']}
                visible={visible}
                onBackButtonPress={() => setVisible(false)}
                style={styles.dropDownModal}>
                <SafeAreaView style={styles.rootView}>
                    <View style={[styles.elevatedCard]}>
                        <TouchableOpacity
                            onPress={() => setVisible(false)}
                            style={styles.backArrow}>
                            <BackArrow />
                        </TouchableOpacity>
                        <View style={[styles.txtHeaderWrapper]}>
                            <Text style={styles.txtHeader}>{'States'}</Text>
                        </View>
                    </View>

                    <FlatList
                        data={data}
                        renderItem={renderItem}
                        style={styles.stateContainer}
                        onEndReached={onEndReached}
                        onEndReachedThreshold={0.5}
                        showsVerticalScrollIndicator={false}
                        keyExtractor={(item, index) => index.toString()}
                        ItemSeparatorComponent={() => <View style={styles.ItemSeparator} />}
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
                </SafeAreaView>
            </Modal>
        );
    };

    return (
        <React.Fragment>
            <TouchableOpacity
                ref={DropdownButton}
                activeOpacity={0.7}
                style={[styles.dropDownBox, containerStyle]}
                onPress={() => setVisible(!visible)}>
                <Text style={styles.dropDownText}>
                    {!!selectedState ? selectedState : t(`${screenName}.state`)}
                    {/* {selectedState} */}
                </Text>
                {loader ? (
                    <ActivityIndicator color={colors.black_ripple_color} />
                ) : (
                    <DropDownArrow />
                )}
            </TouchableOpacity>
            {renderDropDown()}
            {!!showErrorField && (
                <Animatable.Text
                    style={[styles.errorText]}
                    useNativeDriver
                    animation={'shake'}>
                    {errorMessage}
                </Animatable.Text>
            )}
        </React.Fragment>
    );
}

DropDown.propTypes = {
    data: PropTypes.any,
    selectedState: PropTypes.any,
    onSelect: PropTypes.func,
    containerStyle: PropTypes.any,
    showErrorField: PropTypes.bool,
    errorMessage: PropTypes.string,
    selectedIndex: PropTypes.number,
    setSelectedState: PropTypes.func,
    setSelectedIndex: PropTypes.func,
    finished: PropTypes.bool,
    onEndReached: PropTypes.func,
    loader: PropTypes.bool,
};

const styles = StyleSheet.create({
    rootView: {
        flex: 1,
    },
    container: {},
    dropDownContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingHorizontal: spacing.SIDE_SPACING,
        paddingVertical: spacing.SIDE_SPACING,
    // borderBottomWidth: 0.9,
    // borderColor: colors.black_ripple_color,
    },
    dropDownBox: {
        borderColor: colors.black,
        borderWidth: 0.9,
        borderRadius: 2,
        backgroundColor: colors.white,
        height: BTN_HEIGHT,
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingHorizontal: spacing.SIDE_SPACING,
        marginVertical: spacing.HOME_BRAND_V,
    },
    padding: {
        paddingHorizontal: widthToDp(1),
    },
    txtHeaderWrapper: {
    // textAlign: 'center',
    // textAlignVertical: 'center',
        height: BTN_HEIGHT,
        justifyContent: 'center',
        alignItems: 'center',
        flex: 1,
    },
    txtHeader: {
        color: colors.black,
        ...fonts.quicksandMedium16,
    },
    headerContainer: {
        borderWidth: 0.9,
        borderColor: colors.black_ripple_color,
    },
    stateContainer: {
        borderWidth: 0.9,
        borderColor: colors.black_ripple_color,
        borderRadius: 3,
        marginBottom: spacing.SIDE_SPACING,
        paddingTop: widthToDp(2),
    },
    dropDownModal: {
        flex: 1,
        backgroundColor: colors.white,
        margin: 0,
    },
    dropDownText: {
        color: colors.black,
        ...fonts.quicksandRegular14,
        textAlignVertical: 'center',
        textAlign: 'center',
        includeFontPadding: false,
    },
    errorText: {
        color: colors.red,
        ...fonts.quicksandRegular12,
    },
    backArrow: {
        padding: widthToDp(1),
        marginLeft: spacing.SIDE_SPACING,
    },
    elevatedCard: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-around',
        shadowColor: colors.black,
        shadowOffset: {
            width: 0,
            height: 2,
        },
        shadowOpacity: 0.25,
        shadowRadius: 3.84,
        elevation: 5,
        backgroundColor: colors.white,
        borderRadius: 3,
    },
    ItemSeparator: {
        borderBottomWidth: 0.9,
        borderColor: colors.black_ripple_color,
    },
});
