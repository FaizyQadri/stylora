import * as React from 'react';
import Svg, {G, Ellipse, Path} from 'react-native-svg';
import PropTypes from 'prop-types';

const MyProfileTabIcon = ({activeColor, ...props}) => (
    <Svg
        xmlns="http://www.w3.org/2000/svg"
        width={20.406}
        height={21.294}
        viewBox="0 0 20.406 21.294"
        {...props}>
        <G
            data-name="Group 130"
            fill={!!activeColor ? activeColor : 'none'}
            stroke="#000">
            <G data-name="Ellipse 33" transform="translate(5.944)">
                <Ellipse cx={5.672} cy={5.762} rx={5.672} ry={5.762} stroke="none" />
                <Ellipse cx={5.672} cy={5.762} rx={5.172} ry={5.262} />
            </G>
            <Path
                data-name="Path 26"
                d="M.499 21.276c.279-7.815 19.83-4.805 19.83-4.805"
            />
        </G>
    </Svg>
);
MyProfileTabIcon.propTypes = {
    activeColor: PropTypes.string,
};

export default MyProfileTabIcon;
