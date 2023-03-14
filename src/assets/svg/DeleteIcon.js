import * as React from 'react';
import Svg, {G, Path} from 'react-native-svg';

const DeleteIcon = props => (
    <Svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 12.792 14.255"
        width={12.792}
        height={14.255}
        {...props}>
        <G data-name="Group 326" fill="none" stroke="#000" strokeWidth={0.5}>
            <Path
                data-name="Icon material-delete"
                d="M1.128 12.477a1.659 1.659 0 0 0 1.756 1.528h7.024a1.659 1.659 0 0 0 1.756-1.528v-9.17H1.128ZM12.542 1.014H9.469L8.591.25h-4.39l-.878.764H.25v1.528h12.292Z"
            />
            <Path data-name="Path 47" d="M4.794 5.488v4.291" strokeLinecap="round" />
            <Path data-name="Path 48" d="M6.396 5.488v4.291" strokeLinecap="round" />
            <Path data-name="Path 49" d="M7.997 5.488v4.291" strokeLinecap="round" />
        </G>
    </Svg>
);

export default DeleteIcon;
