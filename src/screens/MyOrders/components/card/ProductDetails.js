import {StyleSheet, Text, View, TouchableOpacity} from 'react-native';
import React from 'react';
// import staticimages from '@constants/staticimages';
import spacing from '@constants/spacing';
import size from '@constants/size';
import colors from '@constants/colors';
import fonts from '@constants/fonts';
import {useNavigation} from '@react-navigation/native';
import {widthToDp} from '@constants/Responsive';
import PropTypes from 'prop-types';
import FastImage from 'react-native-fast-image';
import {useLocalization} from 'src/utils/hooks/useLocalization';

const IMG_SIZE = widthToDp(16);

export default function ProductDetails({
    order_id,
    orderStatus,
    productName,
    productImage,
}) {
    // localization start
    const {t} = useLocalization();
    const screenName = 'MyOrders';
    // const Status = orderStatus[0].toUpperCase() + orderStatus.slice(1);
    const Status = orderStatus;
    const navigation = useNavigation();
    const onPress = () => {
        navigation.navigate('OrderDetails', {order_id});
    };
    return (
        <TouchableOpacity onPress={onPress}>
            <View style={styles.wrapper}>
                <View style={styles.orderDetailContainer}>
                    <FastImage
                        source={{uri: productImage}}
                        style={styles.productImage}
                        resizeMode={FastImage.resizeMode.cover}
                    />
                    <View style={styles.textWrapper}>
                        <Text numberOfLines={2} style={styles.itemText}>
                            {productName}
                        </Text>
                        <Text style={styles.deliveryStatusText}>
                            {`${t(`${screenName}.delivery`)} ${Status}`}
                        </Text>
                    </View>
                </View>
            </View>
        </TouchableOpacity>
    );
}

ProductDetails.propTypes = {
    order_id: PropTypes.any,
    productName: PropTypes.string,
    orderStatus: PropTypes.string,
    productImage: PropTypes.string,
};

const styles = StyleSheet.create({
    wrapper: {},
    orderDetailContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        marginLeft: spacing.ICON_PADDING,
        marginTop: widthToDp(4),
    },
    productImage: {
        borderRadius: size.PRODUCT_IMAGE_BORDER_RADIUS,
        width: IMG_SIZE,
        aspectRatio: 0.9,
    },
    textWrapper: {
        marginLeft: spacing.ORDER_DETAIL_V,
        flex: 0.8,
    },
    itemText: {
        color: colors.grey,
        ...fonts.quicksandMedium12,
        marginBottom: widthToDp(1.5),
    },
    deliveryStatusText: {
        ...fonts.quicksandRegular12,
        color: colors.grey,
    },
});
