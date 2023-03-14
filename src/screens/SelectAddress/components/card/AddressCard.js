import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import React from 'react';
import spacing from '@constants/spacing';
import fonts from '@constants/fonts';
import colors from '@constants/colors';
import { heightToDp, widthToDp } from '@constants/Responsive';
import DeleteIcon from '@assets/svg/DeleteIcon';
import ForwardArrow from '@assets/svg/ForwardArrow';
import PropTypes from 'prop-types';
import { useNavigation } from '@react-navigation/native';
import { TouchableWithoutFeedback } from 'react-native';
import { useDispatch } from 'react-redux';
import { setSelectedAddress } from '@redux/slice/AddressSlice';
import { useLocalization } from 'src/utils/hooks/useLocalization';

const AddressCard = ({
    setDefault,
    addressDetails,
    showDialogueBox,
    screenName,
    hasSelectedAddress,
}) => {
    // localization start
    const { t } = useLocalization();
    const screen = 'SelectAddress';

    const dispatch = useDispatch();
    let userName = `${addressDetails.address_name}`;
    let mobile_number = `${addressDetails.country.phone_code} ${addressDetails.mobile_no}`;
    let city = `${addressDetails.city_name}`;
    let pincode = `${addressDetails.pincode}`;
    let state = `${addressDetails.state.state_name}`;
    let country = `${addressDetails.country.country_name}`;
    let address = `${addressDetails.flat}, ${addressDetails.area}, ${addressDetails.land_mark}`;

    const navigation = useNavigation();

    const selectAddress = () => {
        dispatch(setSelectedAddress(addressDetails));
        if (screenName === 'Payment') {
            navigation.navigate('Payment');
        }
    };
    const onEdit = async () => {
        navigation.navigate('AddAddress', {
            addressDetails: addressDetails,
            editScreen: 'Update Address',
        });
    };

    return (
        <TouchableWithoutFeedback onPress={selectAddress}>
            <View style={[hasSelectedAddress ? styles.elevatedCard : styles.wrapper]}>
                <View style={styles.addressCardWrapper}>
                    <View style={styles.nameContainer}>
                        <View style={styles.container}>
                            <Text style={styles.name}>{`${userName}`}</Text>
                        </View>
                        {setDefault === '1' && (
                            <View style={styles.defaultBtnWrapper}>
                                <View style={styles.defaultBtnConatiner}>
                                    <Text numberOfLines={1} style={styles.defultText}>
                                        {t(`${screen}.default`)}
                                    </Text>
                                </View>
                                <View style={styles.defaultBgProvider} />
                            </View>
                        )}
                    </View>

                    <View style={{ marginBottom: heightToDp(1) }}>
                        <Text style={styles.phoneNumber}>{`+${mobile_number}`}</Text>
                    </View>

                    <View style={styles.addressContainer}>
                        <View style={styles.container}>
                            <Text style={styles.addressText}>{address}</Text>
                        </View>
                        <TouchableOpacity onPress={onEdit} style={styles.iconWrapper}>
                            <ForwardArrow width={widthToDp(10)} height={widthToDp(4)} />
                        </TouchableOpacity>
                    </View>
                    <View style={{ marginBottom: widthToDp(1) }}>
                        <Text style={styles.cityPincode}>{`${city} - ${pincode}`}</Text>
                    </View>
                    <View style={styles.stateContainer}>
                        <View style={styles.container}>
                            <Text style={styles.stateText}>{`${state}, ${country}`}</Text>
                        </View>
                        <TouchableOpacity
                            onPress={showDialogueBox}
                            style={styles.iconWrapper}>
                            <DeleteIcon width={widthToDp(10)} height={widthToDp(4)} />
                        </TouchableOpacity>
                    </View>
                </View>
                <View style={styles.bgProvider} />
            </View>
        </TouchableWithoutFeedback>
    );
};

AddressCard.propTypes = {
    setDefault: PropTypes.string,
    addressDetails: PropTypes.object,
    showDialogueBox: PropTypes.func,
    screenName: PropTypes.any,
    hasSelectedAddress: PropTypes.bool,
};

export default AddressCard;

const styles = StyleSheet.create({
    wrapper: {
        marginHorizontal: spacing.SIDE_SPACING,
    },
    container: {
        width: '78%',
    },
    addressCardWrapper: {
        padding: spacing.SIDE_SPACING,
    },
    name: {
        ...fonts.quicksandRegular14,
        color: colors.black,
    },
    nameContainer: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: heightToDp(1),
    },
    phoneNumber: {
        ...fonts.quicksandMedium14,
        color: colors.black,
    },
    cityPincode: {
        ...fonts.quicksandRegular12,
        color: colors.grey,
    },
    addressContainer: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: widthToDp(1),
    },
    addressText: {
        ...fonts.quicksandRegular12,
        color: colors.grey,
    },
    defultText: {
        color: colors.black,
        ...fonts.quicksandBold12,
        includeFontPadding: false
    },
    defaultBtnWrapper: {
        justifyContent: 'center',
        width: widthToDp(20),
        height: widthToDp(5),
        position: 'absolute',
        right: 0,
        top: 0,
    },
    defaultBtnConatiner: {
        zIndex: 2,
        paddingHorizontal: widthToDp(4),
        borderRadius: 2,
    },
    stateContainer: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
    },
    stateText: {
        ...fonts.quicksandRegular12,
        color: colors.grey,
    },
    bgProvider: {
        position: 'absolute',
        width: '100%',
        height: '100%',
        backgroundColor: colors.lotion,
        zIndex: -1,
        flex: 1,
    },
    defaultBgProvider: {
        position: 'absolute',
        width: '100%',
        height: '100%',
        backgroundColor: colors.yellow,
        zIndex: 1,
        opacity: 0.4,
        flex: 1,
    },
    iconWrapper: {
        flex: 1,
        alignItems: 'flex-end',
    },
    selectedAddress: {
        borderWidth: 0.9,
        borderRadius: 4,
        borderColor: colors.black,
    },
    elevatedCard: {
        shadowColor: colors.black,
        shadowOffset: {
            width: 0,
            height: 2,
        },
        shadowOpacity: 0.25,
        shadowRadius: 3.84,
        elevation: 5,
        backgroundColor: colors.white,
        marginHorizontal: spacing.SIDE_SPACING,
        borderRadius: widthToDp(2),
        borderColor: colors.black,
        borderWidth: 0.9,
        overflow: 'hidden',
    },
});
