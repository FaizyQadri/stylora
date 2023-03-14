import * as React from 'react';
import Svg, {G, Path} from 'react-native-svg';

const SecurePaymentIcon = props => {
    return (
        <Svg
            xmlns="http://www.w3.org/2000/svg"
            width={25.601}
            height={27.308}
            viewBox="0 0 25.601 27.308"
            {...props}>
            <G data-name="Group 140" fill="none" stroke="#393a3c">
                <Path
                    d="M-864.65 4912.332s-4.574 2.982-12.351 2.982v10.02a11.821 11.821 0 006.588 10.426l5.763 2.981 5.763-2.981a11.821 11.821 0 006.588-10.426v-10.02c-7.776 0-12.351-2.982-12.351-2.982z"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeMiterlimit={10}
                    strokeWidth={0.9}
                    transform="translate(877.45 -4911.882)"
                />
                <Path
                    d="M-857.788 4927.857v-7.26c0-.154-.2-.279-.457-.279h-12.809c-.253 0-.457.125-.457.279v7.26c0 .154.2.279.457.279h12.808c.253.001.458-.125.458-.279z"
                    strokeLinecap="square"
                    strokeLinejoin="round"
                    strokeMiterlimit={10}
                    strokeWidth={0.9}
                    transform="translate(877.45 -4911.882)"
                />
                <G
                    data-name="Rectangle 87"
                    transform="translate(877.45 -4911.882) translate(-869 4923.742)"
                    strokeWidth={0.5}>
                    <Path stroke="none" d="M0 0H2V2H0z" />
                    <Path d="M0.25 0.25H1.75V1.75H0.25z" />
                </G>
            </G>
        </Svg>
    );
};

export default SecurePaymentIcon;
