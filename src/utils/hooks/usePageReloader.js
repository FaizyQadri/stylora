import {useSelector, useDispatch} from 'react-redux';
import { setReloader } from '@redux/slice/ReloadPage'; 

const usePageReloader = (currentRouteName, screenToReload) => {
    const dispatch = useDispatch();

    const pages = useSelector(state => state.ReloadPage.pages);

    const reloadPrevScreen = () =>
        dispatch(setReloader({[screenToReload]: !!!pages[screenToReload]}));

    return {
        reload: !!pages[currentRouteName],
        reloadPrevScreen,
    };
};
export {usePageReloader};