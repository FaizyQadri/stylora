import urls from '@constants/urls';
import makeNetworkRequest from '@api/makeNetworkRequest';
const AuthenticationServices = {
    /**
   *@method login
   * @param {object} formdata
   * @returns {Promise} returns user data
   */
    login: function (formdata, source) {
        return makeNetworkRequest(source).post(urls.loginApi, formdata);
    },
    register: function (formdata, source) {
        return makeNetworkRequest(source).post(urls.registerApi, formdata);
    },
    forgot_password_api: function (formdata, source) {
        return makeNetworkRequest(source).post(urls.forgot_password_api, formdata);
    },
};
export default AuthenticationServices;
