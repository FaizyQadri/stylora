import { getLoader, setLoader } from '@redux/slice/LoaderSlice';
import { useDispatch, useSelector } from 'react-redux';
/**
 *
 * @param {string} apiname
 * @returns {[boolean,function]} function returns api loading state and a function to toggle api loading state
 */
const useLoader = apiname => {
    const dispatch = useDispatch();
    const loaders = useSelector(getLoader);

    /**
     *
     * @param {boolean} state
     * @returns function that toggle api toggle state
     */
    const setLoading = state =>
        dispatch(setLoader({ [apiname]: { isLoading: state } }));
    return [!!loaders[apiname]?.isLoading, setLoading];
};
export { useLoader };
