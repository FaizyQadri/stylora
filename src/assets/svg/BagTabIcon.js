import * as React from 'react';
import Svg, { G, Path, Ellipse } from 'react-native-svg';
import PropTypes from 'prop-types';

const BagTabIcon = ({activeColor, ...props}) => (
    <Svg
        xmlns="http://www.w3.org/2000/svg"
        width={22.981}
        height={21.473}
        viewBox="0 0 22.981 21.473"
        {...props}
    >
        <G data-name="Group 124">
            <G
                data-name="Path 24"
                fill={!!activeColor ? activeColor :'#fff'}
                strokeLinecap="square"
                strokeLinejoin="round"
            >
                <Path d="M11.864 21.022c-1.846 0-3.694-.218-5.345-.63-1.703-.427-3.157-1.052-4.204-1.81-.887-.641-1.466-1.557-1.721-2.721C.36 14.8.41 13.569.739 12.3c.757-2.94 2.765-5.33 4.67-5.563l1.365-.168c3.582-.444 7.287-.902 10.657-.902h.177c1.5.007 3.238 1.967 4.227 4.766.928 2.63 1.22 6.345-1.01 8.164-.964.785-2.274 1.397-3.894 1.82-1.518.395-3.27.604-5.067.604Z" />
                <Path
                    d="M17.431 6.118c-3.342 0-7.033.457-10.602.898l-1.365.168c-1.703.208-3.587 2.505-4.29 5.229-.31 1.2-.358 2.36-.14 3.351.23 1.054.75 1.879 1.545 2.453 2.008 1.453 5.566 2.355 9.285 2.355 3.647 0 6.89-.868 8.676-2.323 1.082-.882 1.417-2.252 1.508-3.245.122-1.34-.104-2.91-.637-4.42-.456-1.29-1.106-2.452-1.833-3.274-.676-.766-1.376-1.19-1.972-1.192h-.175m0-.9h.18c3.87.019 7.794 10.228 3.497 13.729-4.296 3.5-14.588 3.232-19.057 0-4.47-3.233-.837-12.15 3.304-12.656 4.077-.497 8.253-1.073 12.076-1.073Z"
                    fill="#000"
                />
            </G>
            <G
                data-name="Ellipse 31"
                transform="translate(7.001 9.148)"
                stroke="#000"
                strokeWidth={0.9}
            >
                <Ellipse cx={1.035} cy={0.973} rx={1.035} ry={0.973} stroke="none" />
                <Ellipse cx={1.035} cy={0.973} rx={0.585} ry={0.523} fill="none" />
            </G>
            <G
                data-name="Ellipse 32"
                transform="translate(12.906 9.148)"
                stroke="#000"
                strokeWidth={0.9}
            >
                <Ellipse cx={1.035} cy={0.973} rx={1.035} ry={0.973} stroke="none" />
                <Ellipse cx={1.035} cy={0.973} rx={0.585} ry={0.523} fill="none" />
            </G>
            <Path
                data-name="Path 25"
                d="M7.131 6.367a7.773 7.773 0 0 1 .516-3.373A3.463 3.463 0 0 1 11.256.45c1.657 0 2.8.628 3.852 2.544a14.185 14.185 0 0 1 1.144 2.326"
                fill="none"
                stroke="#000"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={0.9}
            />
        </G>
    </Svg>
);
BagTabIcon.propTypes = {
    activeColor:PropTypes.string
};
export default BagTabIcon;
