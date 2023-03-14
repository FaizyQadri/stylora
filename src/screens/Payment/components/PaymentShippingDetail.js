import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import React from 'react';
import spacing from '@constants/spacing';
import fonts from '@constants/fonts';
import colors from '@constants/colors';
import { heightToDp, widthToDp } from '@constants/Responsive';
import { useNavigation } from '@react-navigation/native';
import PropTypes from 'prop-types';
import { useLocalization } from 'src/utils/hooks/useLocalization';

const PaymentShippingDetail = ({ selectedAddress }) => {
    // localization start
    const { t } = useLocalization();
    const screenName = 'Payment';

    const navigation = useNavigation();

    const onChangeAddress = screen => {
        navigation.navigate(screen, { screenName: 'Payment' });
    };

    const address_name = selectedAddress?.address_name ?? '';
    const mobile_no = selectedAddress?.mobile_no ?? '';
    const area = selectedAddress?.area ?? '';
    const city_name = selectedAddress?.city_name ?? '';
    const flat = selectedAddress?.flat ?? '';
    const land_mark = selectedAddress?.land_mark ?? '';
    const pincode = selectedAddress?.pincode ?? '';
    const stateName = selectedAddress?.state?.state_name ?? '';
    const countryName = selectedAddress?.country?.country_name ?? '';
    const userAddress = `${flat}, ${area}, ${land_mark}, ${city_name} - ${pincode}`;

    return (
        <View style={styles.wrapper}>
            <Text style={styles.title}>{t(`${screenName}.shipAddress`)}</Text>
            {/* <View style={styles.elevatedCard}>
                {selectedAddress?.id ? (
                    <React.Fragment>
                        <Text style={styles.name}>{address_name}</Text>
                        <Text style={styles.phoneNumber}>
                            {`${t(`${screenName}.country_code`)} ${mobile_no}`}
                        </Text>
                        <Text style={styles.address}>{userAddress}</Text>
                        <View style={styles.stateContainer}>
                            <Text style={styles.stateText}>
                                {`${stateName}, ${countryName}`}
                            </Text>
                            <TouchableOpacity
                                onPress={() => onChangeAddress('SelectAddress')}>
                                <Text style={styles.changeAddressText}>
                                    {t(`${screenName}.changeAddress`)}
                                </Text>
                            </TouchableOpacity>
                        </View>
                    </React.Fragment>
                ) : (
                    <TouchableOpacity
                        onPress={() => onChangeAddress('SelectAddress')}
                        style={styles.addAddress}>
                        <Text style={styles.title}>{t(`${screenName}.selectAddress`)}</Text>
                    </TouchableOpacity>
                )}
            </View> */}

            <View style={styles.elevatedCard}>
                {selectedAddress?.id ? (
                    <React.Fragment>
                        <View style={styles.main}>
                            <View>
                                <Text style={styles.name}>
                                    {address_name}
                                </Text>
                                <Text style={styles.phoneNumber}>
                                    {`${t(`${screenName}.country_code`)} ${mobile_no}`}
                                </Text>
                            </View>
                            <Text style={styles.address}>{userAddress}</Text>
                            <View style={styles.stateContainer}>
                                <Text style={styles.stateText}>
                                    {`${stateName}, ${countryName}`}
                                </Text>
                                <TouchableOpacity
                                    onPress={() => onChangeAddress('SelectAddress')}>
                                    <Text style={styles.changeAddressText}>
                                        {t(`${screenName}.changeAddress`)}
                                    </Text>
                                </TouchableOpacity>
                            </View>
                        </View>
                    </React.Fragment>
                ) : (
                    <TouchableOpacity
                        onPress={() => onChangeAddress('SelectAddress')}
                        style={styles.addAddress}>
                        <Text style={styles.title}>{t(`${screenName}.selectAddress`)}</Text>
                    </TouchableOpacity>
                )}
            </View>
        </View>
    );
};

PaymentShippingDetail.propTypes = {
    selectedAddress: PropTypes.object,
};

export default PaymentShippingDetail;

const styles = StyleSheet.create({
    wrapper: {
        marginHorizontal: spacing.SIDE_SPACING,
    },
    main: {
        padding: spacing.SIDE_SPACING,
    },
    title: {
        ...fonts.quicksandMedium14,
        marginVertical: heightToDp(2),
        color: colors.black,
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
        borderRadius: widthToDp(2),
    },
    name: {
        ...fonts.quicksandMedium14,
        color: colors.black,
        paddingBottom: widthToDp(1),
        // marginBottom: heightToDp(1),
    },
    phoneNumber: {
        ...fonts.quicksandRegular12,
        color: colors.black,
        paddingBottom: widthToDp(1),
        // marginBottom: heightToDp(0.7),
    },
    address: {
        ...fonts.quicksandRegular12,
        color: colors.black,
        paddingBottom: widthToDp(1),
    },
    stateContainer: {
        flexDirection: 'row',
        alignContent: 'center',
        justifyContent:'space-between',
    },
    stateText: {
        ...fonts.quicksandRegular12,
        color: colors.black,
        flex:1,
    },
    changeAddressText: {
        ...fonts.quicksandBold14,
        color: colors.yellow,
    },
    addAddress: {
        justifyContent: 'center',
        alignItems: 'center',
        borderWidth: 0.9,
        borderColor: colors.black,
        borderRadius: 3,
    },
    // address: {
    //     color: colors.grey,
    //     ...fonts.quicksandMedium14,
    //     paddingVertical: widthToDp(1),
    // },
});




