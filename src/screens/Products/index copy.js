import { StyleSheet, View, FlatList } from 'react-native';
import React, { useEffect, useState } from 'react';
import colors from '@constants/colors';
import commonStyle from '@styles/commonStyle';
import CustomButton from '@button/CustomButton';
// import {useNavigation} from '@react-navigation/native';
import OrderSummaryStrip from './components/OrderSummaryStrip';
import OrderStatusCard from './components/card/OrderStatusCard';
import ShippingCard from './components/card/ShippingCard';
import BagItems from './components/BagItems';
import BagItemList from './components/list/BagItemList';
import OrderServices from '@services/OrderServices';
import { useCancelToken } from 'src/utils/hooks/useCancelToken';
import { SUCCESS_CODE } from '@api/StatusCodes';
import { useLoader } from 'src/utils/hooks/useLoader';
import Loader from '@components/Animation/Loader';
import { useLocalization } from 'src/utils/hooks/useLocalization';

export default function OrderDetails(props) {
    // localization start
    const { t } = useLocalization();
    const screenName = 'OrderDetails';

    const source = useCancelToken();
    const [orders, setOrders] = useState([]);
    // eslint-disable-next-line react/prop-types
    const order_id = props.route?.params?.order_id;

    const delivery_status = orders[0]?.order_delivery_status ?? '';
    const userChoice = orders[0]?.user_choice ?? '';
    const [loader, setLoader] = useLoader('all_order');
    const onPress = () => { };

    const fetchOrderList = async () => {
        try {
            // eslint-disable-next-line no-undef
            const formdata = new FormData();
            formdata.append('country_id', '1');
            formdata.append('order_id', order_id);
            setLoader(true);
            const response = await OrderServices.order_listing(formdata, source);
            setLoader(false);
            if (response.data.success === SUCCESS_CODE) {
                let myOrder = response.data.data.result;
                setOrders(myOrder);
            }
        } catch (error) {
            console.log(error, 'from catch block of fetchOrderList 2');
        }
    };

    const onRefresh = () => {
        onMounted();
    };

    const onMounted = () => {
        fetchOrderList();
    };

    useEffect(() => {
        onMounted();
    }, []);
    return (
        <React.Fragment>
            {loader ? (
                <Loader />
            ) : (
                <View style={styles.container}>
                    <FlatList
                        data={orders}
                        showsVerticalScrollIndicator={false}
                        refreshing={loader}
                        onRefresh={onRefresh}
                        ListHeaderComponent={() => (
                            <React.Fragment>
                                <OrderSummaryStrip
                                    orderId={orders[0]?.order_id ?? ''}
                                    deliveryStatus={delivery_status}
                                />
                                <OrderStatusCard
                                    createdAt={orders[0]?.created_at ?? ''}
                                    order_status={delivery_status}
                                />
                            </React.Fragment>
                        )}
                        ListFooterComponent={() => {
                            return (
                                <React.Fragment>
                                    <BagItems nosOfProducts={orders[0]?.no_of_products ?? '0'} />
                                    <BagItemList userChoice={userChoice} itemData={orders} />
                                    <ShippingCard shippingAddress={orders[0]?.shipping_details} />
                                </React.Fragment>
                            );
                        }}
                    />
                    <View style={[commonStyle.absoluteWrapper]}>
                        <CustomButton
                            title={t(`${screenName}.reorder`)}
                            onPress={onPress}
                        />
                    </View>
                </View>
            )}
        </React.Fragment>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: colors.white,
    },
    contentContainerStyle: {},
});
