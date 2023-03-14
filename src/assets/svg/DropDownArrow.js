import colors from '@constants/colors';
import * as React from 'react';
import Svg, {Path} from 'react-native-svg';

const DropDownArrow = props => (
    <Svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 10.055 5.303"
        width={10.055}
        height={5.303}
        fill={colors.grey}
        {...props}>
        <Path data-name="Path 45" d="m0 0 5.027 5.3L10.055 0" fill={colors.grey} />
    </Svg>
);

export default DropDownArrow;
