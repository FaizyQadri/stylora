import colors from '@constants/colors';
import * as React from 'react';
import Svg, {Text, TSpan} from 'react-native-svg';

const XIcon = props => {
    return (
        <Svg
            xmlns="http://www.w3.org/2000/svg"
            width={12}
            height={25}
            viewBox="0 0 12 25"
            {...props}>
            <Text
                transform="translate(0 20)"
                fontSize={21}
                fontFamily="Rubik-Regular">
                <TSpan x={0} y={0} fill={colors.black}>
                    {'x'}
                </TSpan>
            </Text>
        </Svg>
    );
};

export default XIcon;
