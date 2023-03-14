import * as React from 'react';
import Svg, {G, Rect, Path} from 'react-native-svg';
import PropTypes from 'prop-types';

const CategoriesTabIcon = ({activeColor, ...props}) => (
    <Svg
        xmlns="http://www.w3.org/2000/svg"
        width={22.131}
        height={21.023}
        viewBox="0 0 22.131 21.023"
        {...props}>
        <G data-name="Group 127" fill={!!activeColor ? activeColor : 'none'}>
            <G
                data-name="Rectangle 80"
                transform="translate(0 1.735)"
                stroke="#000"
                strokeWidth={0.9}>
                <Rect width={8.1} height={8.037} rx={2} stroke="none" />
                <Rect x={0.45} y={0.45} width={7.2} height={7.137} rx={1.55} />
            </G>
            <G
                data-name="Rectangle 81"
                transform="translate(0 12.986)"
                stroke="#000"
                strokeWidth={0.9}>
                <Rect width={8.1} height={8.037} rx={2} stroke="none" />
                <Rect x={0.45} y={0.45} width={7.2} height={7.137} rx={1.55} />
            </G>
            <G data-name="Path 27">
                <Path d="m18.335 2.17 1.968 1.893a2.511 2.511 0 0 1-.07 3.73l-2.037 1.83A2.977 2.977 0 0 1 14.2 9.56L12.232 7.67a2.511 2.511 0 0 1 .07-3.73l2.037-1.83a2.977 2.977 0 0 1 3.996.06Z" />
                <Path
                    d="M19.724 4.76a1.888 1.888 0 0 0-.047-.047L17.71 2.818c-.751-.724-1.995-.743-2.773-.042l-2.034 1.832c-.348.314-.548.73-.564 1.173-.016.458.17.9.519 1.238l1.966 1.895c.75.724 1.994.743 2.772.042l2.034-1.832c.349-.314.55-.73.564-1.173a1.627 1.627 0 0 0-.471-1.191m.647-.626c1.014 1.05.961 2.669-.137 3.659L18.2 9.625c-1.124 1.012-2.914.983-4-.063l-1.966-1.895c-1.086-1.047-1.055-2.716.068-3.728l2.034-1.832c1.123-1.012 2.914-.984 4 .063l1.966 1.895.069.07Z"
                    fill="#000"
                />
            </G>
            <G
                data-name="Rectangle 83"
                transform="translate(12.15 12.986)"
                stroke="#000"
                strokeWidth={0.9}>
                <Rect width={8.1} height={8.037} rx={2} stroke="none" />
                <Rect x={0.45} y={0.45} width={7.2} height={7.137} rx={1.55} />
            </G>
        </G>
    </Svg>
);
CategoriesTabIcon.propTypes = {
    activeColor: PropTypes.string,
};
export default CategoriesTabIcon;
