/* eslint-disable no-undef */
import { StyleSheet, View } from 'react-native';
import React, { useState } from 'react';
import colors from '@constants/colors';
import OrderSummaryStrip from './components/OrderSummaryStrip';
import PaymentShippingDetail from './components/PaymentShippingDetail';
import PaymentOptions from './components/PaymentOptions';
import CustomButton from '@button/CustomButton';
import { SUCCESS_CODE } from '@api/StatusCodes';
import { useCancelToken } from 'src/utils/hooks/useCancelToken';
import { useEffect } from 'react';
import OrderServices from '@services/OrderServices';
import { FlatList } from 'react-native';
import { showToast } from 'src/helpers/utility';
import PaymentSuccessful from './components/PaymentSuccessful';
import { usePageReloader } from 'src/utils/hooks/usePageReloader';
import { useDispatch, useSelector } from 'react-redux';
import {
    getSelectedAddress,
    setSelectedAddress,
} from '@redux/slice/AddressSlice';
import { getMyBagInfo } from '@redux/slice/MyBagSlice';
import UserDetailServices from '@services/UserDetailServices';
import { getAppliedCoupon } from '@redux/slice/OrderSlice';
import { useLoader } from 'src/utils/hooks/useLoader';
import Loader from '@components/Animation/Loader';
import RazorpayCheckout from 'react-native-razorpay';
import { useLocalization } from 'src/utils/hooks/useLocalization';

const Payment = () => {
    // localization start
    const { t } = useLocalization();
    const screenName = 'Payment';

    const { reload } = usePageReloader('Payment');
    const myBagInfo = useSelector(getMyBagInfo);
    const selectedAddress = useSelector(getSelectedAddress);
    const selectedCoupon = useSelector(getAppliedCoupon);
    const dispatch = useDispatch();
    const source = useCancelToken();
    const { reloadPrevScreen: setMyBagReload } = usePageReloader(
        'Payment',
        'MyBag',
    );
    const { reloadPrevScreen: setWishlistReload } = usePageReloader(
        'Payment',
        'WishList',
    );
    const [orderId, setOrderId] = useState('');
    const [showSuccess, setShowSuccess] = useState(false);
    const [loader, setLoader] = useLoader('all_address_listing');
    const grandTotal = Number(myBagInfo?.grand_total) ?? '';
    const currency_symbol = myBagInfo?.user_choice_currency_symbol ?? '';
    const productData = myBagInfo?.result || [];
    const user_address_id = selectedAddress?.id;
    const [activeIndex, setActiveIndex] = useState(0);
    const paymentOption = [
        {
            type: 'online_payment',
            title: t(`${screenName}.online`),
        },
        { type: 'cash', title: t(`${screenName}.cash`) },
    ];


    const createNewOrder = async () => {
        if (!user_address_id) return showToast('Select Address');
        try {
            // eslint-disable-next-line no-undef
            const formdata = new FormData();
            formdata.append('user_address_id', user_address_id);
            productData.forEach((product, index) => {
                formdata.append(`products[${index}][product_id]`, product.product_id);
                formdata.append(
                    `products[${index}][quantity]`,
                    product.product_quantity,
                );
            });
            formdata.append('coupon_code', selectedCoupon?.couponCode ?? null);
            formdata.append('payment_type', paymentOption[activeIndex].type);
            formdata.append('country_id', selectedAddress?.country?.id);
            const response = await OrderServices.create_new_order(formdata, source);
            showToast(response.data.message);
            if (response.data.success === SUCCESS_CODE) {
                const order_Id = response.data.data.order_no;
                if (paymentOption[activeIndex].type === 'online_payment') {
                    newOrderPayment(order_Id,);
                } else if (paymentOption[activeIndex].type === 'cash') {
                    setShowSuccess(true);
                    setOrderId(order_Id);
                    setMyBagReload();
                    setWishlistReload();
                }
            }
        } catch (error) {
            console.log(error, 'from block of createNewOrder');
        }
    };


    const newOrderPayment = async (orderId) => {
        setLoader(true);

        try {
            const paymentFormdata = new FormData();
            paymentFormdata.append('country_id', '1');
            paymentFormdata.append('order_id', orderId.slice(-3));
            const response = await OrderServices.new_order_payment(paymentFormdata, source);
            const amount = Number((response.data.amount * 100).toFixed(2));
            const razorpay_api_key = response.data.razorpay_api_key;
            const gateway_id = response.data.gateway_id;
            var options = {
                description: 'Credits towards consultation',
                image: 'https://i.imgur.com/3g7nmJC.png',
                currency: 'INR',
                key: razorpay_api_key, // Your api key
                amount: amount,
                name: 'Data',
                prefill: {
                    email: 'void@razorpay.com',
                    contact: '7666483904',
                    name: 'Razorpay Software',
                },
                theme: { color: colors.lightSalmon },
            };
            RazorpayCheckout.open(options)
                .then(data => {
                    // handle success
                    onSuccess(orderId, gateway_id, razorpay_api_key, data.razorpay_payment_id);

                })
                .catch(error => {
                    // handle failure
                    alert(`Error: ${error.code} | ${error.description}`);
                });
        } catch (error) {
            console.log(error, ' from block of new Order paymnet');
        }
        setLoader(false);
    };


    const onSuccess = async (orderID, gatewayID, gatewayKey, paymentId) => {
        try {
            const formdata = new FormData();
            formdata.append('country_id', '1');
            formdata.append('order_id', orderID.slice(-3));
            formdata.append('gateway_key', paymentId);
            formdata.append('gateway_id', gatewayID);
            setLoader(true);
            const response = await OrderServices.order_payment_success(formdata, source);
            setLoader(false);
            showToast(response.data.message);
            if (response.data.success === SUCCESS_CODE) {
                setShowSuccess(true);
                setOrderId(orderID);
                setMyBagReload();
                setWishlistReload();
            }
        } catch (error) {
            console.log(error, 'Error from on payment succes');
        }

    };



    const fetchAddress = async () => {
        setLoader(true);
        try {
            // eslint-disable-next-line no-undef
            const formdata = new FormData();
            formdata.append('country_id', '1');

            const response = await UserDetailServices.user_address_listing(
                formdata,
                source,
            );
            if (response.data.success === SUCCESS_CODE) {
                let data = response.data.data.result[0];
                if (data?.default_address === '1') {
                    dispatch(setSelectedAddress(data));
                }
            }
        } catch (error) {
            console.log(error, 'from block of fetch address');
        }
        setLoader(false);
    };

    const listFooterComponent = () => {
        return (
            <React.Fragment>
                <PaymentShippingDetail selectedAddress={selectedAddress} />
                <PaymentOptions
                    activeIndex={activeIndex}
                    paymentOption={paymentOption}
                    setActiveIndex={setActiveIndex}
                />
            </React.Fragment>
        );
    };

    const onRefresh = () => {
        onMounted();
    };

    const onMounted = () => {
        fetchAddress();
    };
    const closeSuccessModal = () => setShowSuccess(false);

    useEffect(() => {
        if (selectedAddress?.id) return;
        onMounted();
    }, [reload]);
    return (
        <View style={styles.rootContainer}>
            {loader ? (
                <Loader />
            ) : (
                <React.Fragment>
                    <FlatList
                        data={[1]}
                        contentContainerStyle={styles.contentContainerStyle}
                        ListFooterComponent={listFooterComponent}
                        showsVerticalScrollIndicator={false}
                        refreshing={loader}
                        onRefresh={onRefresh}
                        ListFooterComponentStyle={styles.listFooterComponentStyle}
                        renderItem={() => (
                            <OrderSummaryStrip
                                orders={productData}
                                grandTotal={grandTotal}
                                currency_symbol={currency_symbol}
                            />
                        )}
                    />
                    <PaymentSuccessful
                        visible={showSuccess}
                        orderId={orderId}
                        closeSuccessModal={closeSuccessModal}
                    />
                    <View style={styles.absoluteWrapper}>
                        <CustomButton
                            title={t(`${screenName}.proceedPay`)}
                            onPress={createNewOrder}
                        />
                    </View>
                </React.Fragment>
            )}
        </View>
    );
};

export default Payment;

const styles = StyleSheet.create({
    rootContainer: {
        flex: 1,
        backgroundColor: colors.white,
    },
    contentContainerStyle: {
        flexGrow: 1,
    },
    empty: {
        flex: 1,
    },
    listFooterComponentStyle: {
        flexGrow: 1,
    },
    absoluteWrapper: {
        width: '100%',
        position: 'absolute',
        bottom: 0,
    },
});
