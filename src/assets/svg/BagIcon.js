import * as React from 'react';
import Svg, {Path} from 'react-native-svg';
import PropTypes from 'prop-types';
function BagIcon({color, ...props}) {
    return (
        <Svg
            xmlns="http://www.w3.org/2000/svg"
            width={15.204}
            height={16.488}
            viewBox="0 0 15.204 16.488"
            {...props}>
            <Path
                data-name="Icon awesome-shopping-bag"
                d="M11.717 5.3v-.98A4.027 4.027 0 007.6.4a4.027 4.027 0 00-4.113 3.922V5.3H.4v8.334a2.514 2.514 0 002.572 2.451h9.26a2.514 2.514 0 002.568-2.448V5.3zm-6.173-.98A2.013 2.013 0 017.6 2.361a2.013 2.013 0 012.06 1.961V5.3H5.544zM10.688 8a.736.736 0 11.772-.735.754.754 0 01-.772.735zM4.515 8a.736.736 0 11.772-.735.754.754 0 01-.772.735z"
                fill={color || 'none'}
                // eslint-disable-next-line react/prop-types
                stroke={'#000'}
                strokeWidth={0.8}
            />
        </Svg>
    );
}
BagIcon.propTypes = {
    color: PropTypes.string,
};
export default BagIcon;
