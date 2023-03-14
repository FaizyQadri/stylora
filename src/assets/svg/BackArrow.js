import * as React from 'react';
import Svg, {Path} from 'react-native-svg';

const BackArrow = props => (
    <Svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 20.243 13.501"
        width={20.243}
        height={13.501}
        fill={'#000'}
        {...props}>
        <Path
            data-name="Icon ionic-ios-arrow-round-back"
            d="M7.334.258a.919.919 0 0 1 .007 1.294L3.073 5.834h16.263a.914.914 0 0 1 0 1.828H3.073l4.275 4.286a.925.925 0 0 1-.007 1.294.91.91 0 0 1-1.287-.007L.26 7.395a1.026 1.026 0 0 1-.19-.288.872.872 0 0 1-.07-.352.916.916 0 0 1 .26-.64L6.054.279a.9.9 0 0 1 1.28-.021Z"
        />
    </Svg>
);

export default BackArrow;
