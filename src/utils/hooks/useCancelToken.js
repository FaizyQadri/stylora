import axios from 'axios';
import {useEffect, useRef} from 'react';
import {} from 'react-native';

const useCancelToken = () => {
    const source = useRef(axios.CancelToken.source());
    // useEffect(() => {
    //     return () => {
    //         source.current.cancel('component unmounted');
    //     };
    // }, []);
    return source.current;
};
export {useCancelToken};
