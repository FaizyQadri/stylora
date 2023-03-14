import * as React from 'react';
import Svg, {Path} from 'react-native-svg';

const HomeIcon = props => {
    return (
        <Svg
            xmlns="http://www.w3.org/2000/svg"
            width={15.212}
            height={12.972}
            viewBox="0 0 15.212 12.972"
            {...props}>
            <Path
                data-name="Icon ionic-md-home"
                d="M5.925 12.672V8.548h3.372v4.124h3.428V6.486h2.192L7.606.3.3 6.486h2.192v6.186z"
                fill="none"
                stroke="#000"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={0.6}
            />
        </Svg>
    );
};

export default HomeIcon;
