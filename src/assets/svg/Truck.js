import * as React from 'react';
import Svg, {Path} from 'react-native-svg';

const Truck = props => (
    <Svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 15.79 13.238"
        width={15.79}
        height={13.238}
        fill={'#000'}
        {...props}>
        <Path
            data-name="Icon metro-truck2"
            d="m15.79 7.128-1.974-4.073h-2.961V1.016a1.006 1.006 0 0 0-.987-1.018H.987A1.006 1.006 0 0 0 0 1.016v8.146l.987 1.018h1.251a2.076 2.076 0 0 0-.265 1.018 1.975 1.975 0 1 0 3.948 0 2.076 2.076 0 0 0-.265-1.018h5.464a2.076 2.076 0 0 0-.265 1.018 1.975 1.975 0 1 0 3.948 0 2.076 2.076 0 0 0-.265-1.018h1.252V7.128Zm-4.934 0V4.073h2.046l1.48 3.055h-3.527Z"
        />
    </Svg>
);

export default Truck;
