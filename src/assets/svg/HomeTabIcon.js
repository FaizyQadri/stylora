import * as React from 'react';
import Svg, {G, Path} from 'react-native-svg';
import PropTypes from 'prop-types';

const HomeTabIcon = ({activeColor, ...props}) => (
    <Svg
        xmlns="http://www.w3.org/2000/svg"
        width={24.169}
        height={21.69}
        viewBox="0 0 24.169 21.69"
        {...props}>
        <G
            data-name="Group 126"
            opacity={0.9}
            fill={!!activeColor ? activeColor : 'none'}
            stroke="#000"
            strokeWidth={0.9}>
            <Path
                data-name="Path 17"
                d="M3.405 10.139.425 8.827 2.601 2.57 7.993.451h8.277l5.25 2.119 2.223 6.459s-2.225.941-2.9 1.219"
                strokeLinecap="round"
                strokeLinejoin="bevel"
            />
            <Path
                data-name="Path 18"
                d="M4.54 6.909v12.212a17 17 0 0 0 7.426 2.12 18.994 18.994 0 0 0 7.71-2.12V6.909"
                strokeLinecap="round"
            />
            <Path
                data-name="Path 19"
                d="M7.993.249a4.178 4.178 0 0 0 .946 2.379 4.746 4.746 0 0 0 3.027 1.606 4 4 0 0 0 2.791-1.249 10.515 10.515 0 0 0 1.8-2.736"
            />
            <Path
                data-name="Path 20"
                d="M10.449.652v1.26h3.169V.651"
                strokeLinecap="round"
                strokeLinejoin="bevel"
            />
        </G>
    </Svg>
);
HomeTabIcon.propTypes = {
    activeColor: PropTypes.string,
};
export default HomeTabIcon;
