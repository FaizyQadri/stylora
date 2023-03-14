import colors from '@constants/colors';
import * as React from 'react';
import Svg, {Path} from 'react-native-svg';

const Search = props => (
    <Svg
        xmlns="http://www.w3.org/2000/svg"
        width={13.286}
        height={13.504}
        viewBox="0 0 13.286 13.504"
        {...props}>
        <Path
            fill={colors.black}
            data-name="Icon ionic-ios-search"
            d="m13.13 12.526-3.7-3.79a5.423 5.423 0 0 0 1.159-3.357 5.3 5.3 0 1 0-5.3 5.382 5.227 5.227 0 0 0 3.339-1.2l3.671 3.765a.562.562 0 0 0 .412.179.556.556 0 0 0 .391-.158.588.588 0 0 0 .028-.821ZM5.3 9.607a4.1 4.1 0 0 1-2.944-1.24 7.755 7.755 0 0 1-1.218-2.985 7.734 7.734 0 0 1 1.218-2.984 4.113 4.113 0 0 1 5.882 0 4.267 4.267 0 0 1 0 5.97A4.1 4.1 0 0 1 5.3 9.607Z"
        />
    </Svg>
);

export default Search;
