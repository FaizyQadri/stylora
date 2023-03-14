import * as React from 'react';
import Svg, {G, Path, Circle} from 'react-native-svg';

const ProductFilterIcon = props => {
    return (
        <Svg
            xmlns="http://www.w3.org/2000/svg"
            width={13.611}
            height={13.469}
            viewBox="0 0 13.611 13.469"
            {...props}>
            <G data-name="Group 326" transform="translate(-304.389 -813)">
                <Path
                    data-name="Path 12"
                    d="M315.751 815.579h-10.862l6.379 4.9v5.494l2.218-2.512v-3.877"
                    fill="none"
                    stroke="#000"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={1}
                />
                <Circle
                    data-name="Ellipse 21"
                    cx={2}
                    cy={2}
                    r={2}
                    transform="translate(314 813)"
                    fill="#cf3c3c"
                />
            </G>
        </Svg>
    );
};

export default ProductFilterIcon;
