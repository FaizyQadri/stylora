import {StyleSheet, Text, View} from 'react-native';
import React from 'react';
import spacing from '@constants/spacing';
import colors from '@constants/colors';
import fonts from '@constants/fonts';
import {heightToDp, widthToDp} from '@constants/Responsive';
import PropTypes from 'prop-types';
import {useLocalization} from 'src/utils/hooks/useLocalization';

export default function ShippingCard({shippingAddress}) {
    // localization start
    const {t} = useLocalization();
    const screenName = 'OrderDetails';

    const address = `${shippingAddress?.flat || ''}, ${
        shippingAddress?.area || ''
    }, ${shippingAddress?.land_mark || ''},`;
    return (
        <View style={styles.wrapper}>
            <View style={styles.main}>
                <Text style={styles.heading}>{t(`${screenName}.shipAddress`)}</Text>
                <View style={styles.nameWrapper}>
                    <Text style={styles.ownerDetails}>
                        {shippingAddress?.address_name || ''}
                    </Text>
                    <Text style={styles.ownerDetails}>
                        {`+${shippingAddress?.phone_code || ''} ${
                            shippingAddress?.mobile_no || ''
                        }`}
                    </Text>
                </View>
                <Text style={styles.address}>{address}</Text>
                <Text style={styles.address}>
                    {`${shippingAddress?.city_name || ''} - ${
                        shippingAddress?.pincode || ''
                    }`}
                </Text>
                <Text style={styles.address}>
                    {`${shippingAddress?.state_name || ''} - ${
                        shippingAddress?.country_name || ''
                    }`}
                </Text>
            </View>
            <View style={styles.bgProvider} />
        </View>
    );
}

ShippingCard.propTypes = {
    shippingAddress: PropTypes.object,
};

const styles = StyleSheet.create({
    wrapper: {
        marginTop: heightToDp(1),
        marginBottom: heightToDp(10),
    },
    main: {
        padding: spacing.SIDE_SPACING,
    },
    nameWrapper: {
        flexDirection: 'row',
        marginVertical: spacing.ICON_PADDING,
    },
    heading: {
        color: colors.black,
        ...fonts.quicksandBold16,
    },
    ownerDetails: {
        color: colors.black,
        ...fonts.quicksandMedium14,
        marginRight: spacing.ORDER_DETAIL_V,
    },
    address: {
        color: colors.grey,
        ...fonts.quicksandMedium14,
        paddingVertical: widthToDp(1),
    },
    bgProvider: {
        position: 'absolute',
        width: '100%',
        height: '100%',
        backgroundColor: colors.lotion,
        zIndex: -1,
    },
});
