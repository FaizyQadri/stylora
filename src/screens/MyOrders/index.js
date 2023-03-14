import { StyleSheet, View } from 'react-native';
import React, { useEffect, useMemo, useRef, useState } from 'react';
// import commonStyle from '@styles/commonStyle';
import OrderList from './components/list/OrderList';
import colors from '@constants/colors';
import OrderSummary from './components/card/OrderSummary';
import { useCancelToken } from 'src/utils/hooks/useCancelToken';
import OrderServices from '@services/OrderServices';
import { SUCCESS_CODE } from '@api/StatusCodes';
import { useLoader } from 'src/utils/hooks/useLoader';
import Loader from '@components/Animation/Loader';
import AppBottomSheet from '@components/Modal/AppBottomSheet';
import _ from 'lodash';
import { appModalBottomSheetRef } from '@constants/refs';
import { useLocalization } from 'src/utils/hooks/useLocalization';

export default function MyOrders() {
    // localization start
    const { t } = useLocalization();
    const screenName = 'MyOrders';

    const source = useCancelToken();
    const [orderList, setOrderList] = useState({
        orders: [],
        orderCount: 0,
    });
    const orderStatus = [
        {
            display_name: t(`${screenName}.orderStatus.pending`),
            checkboxValue: false,
            index: 0,
        },
        {
            display_name: t(`${screenName}.orderStatus.processing`),
            checkboxValue: false,
            index: 1,
        },
        {
            display_name: t(`${screenName}.orderStatus.outForDelivery`),
            checkboxValue: false,
            index: 2,
        },
        {
            display_name: t(`${screenName}.orderStatus.delivered`),
            checkboxValue: false,
            index: 3,
        },
        {
            display_name: t(`${screenName}.orderStatus.cancelled`),
            checkboxValue: false,
            index: 4,
        },
    ];

    const timeFilter = [
        {
            display_name: t(`${screenName}.timeFilter.last7Days`),
            value: 7,
            checkboxValue: false,
            index: 5,
        },
        {
            display_name: t(`${screenName}.timeFilter.last1Month`),
            value: 30,
            checkboxValue: false,
            index: 6,
        },
        {
            display_name: t(`${screenName}.timeFilter.last6Months`),
            value: 183,
            checkboxValue: false,
            index: 7,
        },
        {
            display_name: t(`${screenName}.timeFilter.anytime`),
            value: null,
            checkboxValue: false,
            index: 8,
        },
    ];

    const [sortByOrderStatus, setSortByOrderStatus] = useState(orderStatus);
    const [sortByTime, setSortByTime] = useState(timeFilter);
    const page = useRef(1);
    const [myOrderLoader, setMyOrderLoader] = useLoader('order');
    const [orderListFinished, setOrderListFinished] = useState(false);
    const [bottomSheet, setBottomSheet] = useState('');

    const sheetConfig = {
        orderStatus: {
            snapPoints: ['50%'],
            list: sortByOrderStatus,
            list2: sortByTime,
            filterKey: 'orderStatus',
        },
    };

    const selectedOrderStatus = useMemo(
        () => sortByOrderStatus.findIndex(item => item.checkboxValue),
        [sortByOrderStatus],
    );
    const selectedTimeFilter = useMemo(
        () => sortByTime.findIndex(item => item.checkboxValue),
        [sortByTime],
    );
    const fetchOrderList = async page => {
        try {
            // eslint-disable-next-line no-undef
            const formdata = new FormData();
            formdata.append('country_id', '1');
            formdata.append('page_no', page);
            formdata.append('limit', '10');

            if (selectedOrderStatus > -1) {
                formdata.append(
                    'order_delivery_status',
                    sortByOrderStatus[selectedOrderStatus].display_name,
                );
            }

            if (
                selectedTimeFilter > -1 &&
                sortByTime[selectedTimeFilter].value !== undefined
            ) {
                formdata.append(
                    'last_no_of_days',
                    sortByTime[selectedTimeFilter].value,
                );
            }

            const response = await OrderServices.order_listing(formdata, source);
            if (response.data.success === SUCCESS_CODE) {
                setOrderListFinished(false);
                setOrderList(prevState => ({
                    ...prevState,
                    orders:
                        page === 1
                            ? response.data.data.result
                            : prevState.orders.concat(response.data.data.result),
                    orderCount: response.data.data.total_records,
                }));
            } else {
                setOrderList(prevState => ({
                    ...prevState,
                    orders: page === 1 ? [] : prevState.orders,
                }));
                setOrderListFinished(true);
            }
        } catch (error) {
            setOrderListFinished(true);
            console.log(error, 'from catch block of fetchOrderList 1');
        }
    };

    const onFilterOrderStatus = async (cloneList, filterTime, isTimeFiter) => {
        if (isTimeFiter) {
            setSortByTime(cloneList);
        } else {
            setSortByOrderStatus(cloneList);
        }
    };

    const openBottomSheetModal = () => setBottomSheet('orderStatus');

    const closeBottomSheetModal = () => {
        setBottomSheet('');
    };

    useEffect(() => {
        if (!!bottomSheet) return;
        if (selectedOrderStatus > -1 || selectedTimeFilter > -1) {
            (async () => {
                setMyOrderLoader(true);
                page.current = 1;
                await fetchOrderList(page.current);
                setMyOrderLoader(false);
            })();
        }
    }, [bottomSheet]);

    const onMounted = () => {
        page.current = 1;
        setMyOrderLoader(true);
        fetchOrderList(page.current).finally(() => {
            setMyOrderLoader(false);
        });
    };

    const onEndReached = () => {
        if (!orderListFinished) {
            page.current += 1;
            fetchOrderList(page.current);
        }
    };

    const onRefresh = () => {
        onMounted();
    };

    useEffect(() => {
        onMounted();
    }, []);

    useEffect(() => {
        if (!bottomSheet.type) return;
        appModalBottomSheetRef.current?.present();
    }, [bottomSheet]);

    return (
        <View style={styles.rootContainer}>
            {myOrderLoader ? (
                <Loader />
            ) : (
                <React.Fragment>
                    <OrderSummary openBottomSheetModal={openBottomSheetModal} />
                    <OrderList
                        orderList={orderList?.orders}
                        finished={orderListFinished}
                        onEndReached={onEndReached}
                        onRefresh={onRefresh}
                        refreshing={false}
                    />
                    {!!bottomSheet && (
                        <AppBottomSheet
                            snapPoints={sheetConfig[bottomSheet].snapPoints}
                            closeAppBottomSheet={closeBottomSheetModal}
                            sheetType={bottomSheet}
                            list={_.cloneDeep(sheetConfig[bottomSheet].list)}
                            listTwo={_.cloneDeep(sheetConfig[bottomSheet].list2)}
                            isVisible={!!bottomSheet}
                            onAppyFilterButton={onFilterOrderStatus}
                        />
                    )}
                </React.Fragment>
            )}
        </View>
    );
}

const styles = StyleSheet.create({
    contentContainerStyle: {
        flexGrow: 1,
        backgroundColor: colors.white,
    },
    rootContainer: {
        flex: 1,
        backgroundColor: colors.white,
    }
});
