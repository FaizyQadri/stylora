import * as React from 'react';
import Svg, { G, Path } from 'react-native-svg';

const DeliveryIcon = props => {
    return (
        <Svg
            xmlns="http://www.w3.org/2000/svg"
            width={31.767}
            height={23.85}
            viewBox="0 0 31.767 23.85"
            {...props}
        >
            <G
                data-name="Group 138"
                fill="none"
                stroke="#393a3c"
                strokeLinejoin="round"
                strokeMiterlimit={10}
                strokeWidth={0.9}
            >
                <Path
                    d="M-401.957 5076.411a2.93 2.93 0 01-2.987 2.869 2.93 2.93 0 01-2.987-2.869 2.93 2.93 0 012.987-2.869 2.93 2.93 0 012.987 2.869zM-421.373 5076.411a2.93 2.93 0 01-2.987 2.869 2.93 2.93 0 01-2.987-2.869 2.93 2.93 0 012.987-2.869 2.93 2.93 0 012.987 2.869zM-407.432 5065.894v.956a1.465 1.465 0 001.494 1.434h1"
                    strokeLinecap="round"
                    transform="translate(430.785 -5055.882)"
                />
                <Path
                    d="M-410.919 5076.414h2.987M-401.957 5076.413h1a1.465 1.465 0 001.494-1.434v-4.659a2.8 2.8 0 00-.739-1.889l-5.636-6.186a2.026 2.026 0 00-1.5-.653h-3.577M-429.339 5076.414h1.991M-427.845 5056.332h16.927v20.082h-7.468"
                    strokeLinecap="square"
                    transform="translate(430.785 -5055.882)"
                />
                <Path
                    d="M-425.356 5063.504h5.472v-1.434l6.472 3.825-6.472 3.825v-1.434h-6.472M-428.343 5063.504h-1.991"
                    strokeLinecap="square"
                    transform="translate(430.785 -5055.882)"
                />
            </G>
        </Svg>
    );
};

export default DeliveryIcon;
