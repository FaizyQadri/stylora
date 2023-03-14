import * as React from 'react';
import Svg, {Path} from 'react-native-svg';
import PropTypes from 'prop-types';

const HeartIcon = ({color, stroke, ...props}) => {
    return (
        <Svg
            xmlns="http://www.w3.org/2000/svg"
            width={18.206}
            height={16.753}
            viewBox="0 0 18.206 16.753"
            {...props}>
            <Path
                data-name="Icon awesome-heart"
                d="M16.035 1.579a4.45 4.45 0 00-6.27.478l-.663.713-.661-.716a4.45 4.45 0 00-6.27-.478 5.21 5.21 0 00-.333 7.309l6.5 7.024a1.022 1.022 0 001.522 0l6.5-7.024a5.206 5.206 0 00-.329-7.309z"
                fill={color || 'none'}
                stroke={stroke || '#000'}
                strokeWidth={1}
            />
        </Svg>
    );
};
HeartIcon.propTypes = {
    color: PropTypes.string,
    stroke: PropTypes.string,
};
export default HeartIcon;
