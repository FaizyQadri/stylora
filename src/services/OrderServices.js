import makeNetworkRequest from '@api/makeNetworkRequest';
import urls from '@constants/urls';

const OrderServices = {
    create_new_order: function (formdata, source) {
        return makeNetworkRequest(source).post(urls.create_new_order, formdata);
        //     {
        //     // transformRequest: (formdata, headers) => {
        //     //     headers['Content-Type'] = 'Application/json';
        //     //     return formdata;
        //     // },
        // });
    },
    order_listing: function (formdata, source) {
        return makeNetworkRequest(source).post(urls.order_listing, formdata);
    },
    coupon_listing: function (formdata, source) {
        return makeNetworkRequest(source).post(urls.coupon_listing, formdata);
    },
    check_coupon: function (formdata, source) {
        return makeNetworkRequest(source).post(urls.check_coupon, formdata);
    },
    new_order_payment: function (formdata, source) {
        return makeNetworkRequest(source).post(urls.new_payment, formdata);
    },
    order_payment_success: function (formdata,source){
        return makeNetworkRequest(source).post(urls.payment_success,formdata);
    }
};

export default OrderServices;
