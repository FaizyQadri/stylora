import makeNetworkRequest from '@api/makeNetworkRequest';
import urls from '@constants/urls';

const UserDetailServices = {
    my_profile: function (formdata, source) {
        return makeNetworkRequest(source).post(urls.myProfile, formdata);
    },
    user_address_listing: function (formdata, source) {
        return makeNetworkRequest(source).post(urls.userAddressList, formdata);
    },
    user_add_address: function (formdata, source) {
        return makeNetworkRequest(source).post(urls.userAddAddress, formdata);
    },
    delete_my_address: function (formdata, source) {
        return makeNetworkRequest(source).post(urls.deleteAddress, formdata);
    },
    update_my_address: function (formdata, source) {
        return makeNetworkRequest(source).post(urls.updateAddress, formdata);
    },
    state_listing: function (formdata, source) {
        return makeNetworkRequest(source).post(urls.stateList, formdata);
    },
    get_pincode_data: function (formdata, source) {
        return makeNetworkRequest(source).post(urls.get_pincode_data, formdata);
    },
    user_general_info: function (formdata, source) {
        return makeNetworkRequest(source).post(urls.user_general_info, formdata, {
            transformRequest: (formdata, headers) => {
                delete headers['access-token'];
                return formdata;
            },
        });
    },
    update_my_profile: function (formdata, source) {
        return makeNetworkRequest(source).post(urls.updateMyProfile, formdata);
    },
    change_password_api: function (formdata, source) {
        return makeNetworkRequest(source).post(urls.changePassword, formdata);
    },
    delete_my_account: function (formdata, source) {
        return makeNetworkRequest(source).post(urls.delete_my_account, formdata);
    },
};

export default UserDetailServices;
