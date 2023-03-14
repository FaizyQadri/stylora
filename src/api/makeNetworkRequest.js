import axios from 'axios';
import DeviceInfo from 'react-native-device-info';
import {Keyboard, Platform} from 'react-native';
import {config} from 'env-config';
import {useAccessToken} from 'src/utils/hooks/useAccessToken';
/**
 * @method makeNetworkRequest
 * @returns
 */
const makeNetworkRequest = source => {
    const axiosInstance = axios.create({
        headers: {
            Authorization: `Basic ${config.AUTHORIZATION}`,
            'Accept-Language': 'en',
            platform: Platform.OS,
            version: DeviceInfo.getVersion(),
            'device-id': DeviceInfo.getDeviceId(),
            'Content-Type': 'multipart/form-data',
            'access-token': useAccessToken(),
        },
        baseURL: config.BASE_URL,
        cancelToken: source?.token,
    });
    axiosInstance.interceptors.response.use(
        response => {
            return response;
        },
        error => {
            console.log(
                JSON.stringify(error, undefined, 4),
                'from catch of makeNetworkRequest',
            );
            return error;
        },
    );

    axiosInstance.interceptors.request.use(
        response => {
            Keyboard.dismiss();
            response.transformRequest = (formdata, headers) => {
                if (!headers['access-token']) {
                    delete headers['access-token'];
                }
                return formdata;
            };
            return response;
        },
        error => {
            console.log(
                JSON.stringify(error, undefined, 4),
                'from catch of makeNetworkRequest',
            );
            return error;
        },
    );

    return axiosInstance;
};

export default makeNetworkRequest;
