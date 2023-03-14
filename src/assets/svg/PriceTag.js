import colors from '@constants/colors';
import * as React from 'react';
import Svg, {G, Path} from 'react-native-svg';

const PriceTag = props => (
    <Svg
        xmlns="http://www.w3.org/2000/svg"
        width={14.254}
        height={13.037}
        viewBox="0 0 14.254 13.037"
        fill={colors.black}
        {...props}>
        <G data-name="Icon ionic-md-pricetags">
            <Path
                data-name="Path 1"
                d="M13.045 1.849v4.419l-6.771 6.384a1.461 1.461 0 0 0 .916.385 1.6 1.6 0 0 0 1-.385l6.069-5.631V3.009Z"
            />
            <Path
                data-name="Path 2"
                d="M11.2 0H6.109L.392 5.879a1.274 1.274 0 0 0-.391.89 1.359 1.359 0 0 0 .391 1l3.939 3.874a1.472 1.472 0 0 0 .916.392 1.6 1.6 0 0 0 1-.392l5.975-5.625V1.003Zm-.977 3.219a1 1 0 1 1 .681-.671.983.983 0 0 1-.681.671Z"
            />
        </G>
    </Svg>
);

export default PriceTag;
