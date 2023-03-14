import * as React from 'react';
import Svg, {G, Path} from 'react-native-svg';
import PropTypes from 'prop-types';

const WishListTabIcon = ({activeColor, ...props}) => (
    <Svg
        xmlns="http://www.w3.org/2000/svg"
        width={37.505}
        height={17.984}
        viewBox="0 0 37.505 17.984"
        {...props}>
        <G data-name="Group 128">
            <G data-name="Group 121">
                <Path
                    data-name="Path 21"
                    d="m.385 17.751 1.828-3.013 16.373-6.96 16.706 6.96 1.828 3.013"
                    fill={!!activeColor ? activeColor : 'none'}
                    stroke="#000"
                    strokeWidth={0.9}
                />
            </G>
            <Path
                data-name="Path 23"
                d="M18.752 7.778h0V.5h-5.374v1.374"
                fill="none"
                stroke="#000"
                strokeLinecap="square"
                strokeLinejoin="bevel"
            />
        </G>
    </Svg>
);

WishListTabIcon.propTypes = {
    activeColor: PropTypes.string,
};
export default WishListTabIcon;
