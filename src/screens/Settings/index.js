import {StyleSheet, View} from 'react-native';
import React, {useState} from 'react';
import colors from '@constants/colors';
import SettingsHeader from './components/SettingsHeader';
import PagesList from './components/PagesList';
import {useEffect} from 'react';
import {useLoader} from 'src/utils/hooks/useLoader';
import {useCancelToken} from 'src/utils/hooks/useCancelToken';
import Loader from '@components/Animation/Loader';
import {SUCCESS_CODE} from '@api/StatusCodes';
import UserDetailServices from '@services/UserDetailServices';
import {usePageReloader} from 'src/utils/hooks/usePageReloader';

const Settings = () => {
    const {reload} = usePageReloader('Settings');
    const source = useCancelToken();
    const [myprofile, setMyprofile] = useState({});
    const [flags, setFlags] = useState({});
    const [loader, setLoader] = useLoader('my_profile');

    const fetchMyProfile = async () => {
        setLoader(true);
        try {
            // eslint-disable-next-line no-undef
            const formdata = new FormData();
            formdata.append('country_id', '1');
            const response = await UserDetailServices.my_profile(
                formdata,
                source,
            );
            if (response.data.success === SUCCESS_CODE) {
                const myProfile = response.data.data.result;
                const flags = response.data.data.flags;
                setMyprofile(myProfile);
                setFlags(flags);
            }
        } catch (error) {
            console.log(error, 'from fetchMyProfile');
        }
        setLoader(false);
    };

    const onMounted = () => {
        fetchMyProfile();
    };
    const onRefresh = () => onMounted();
    useEffect(() => {
        onMounted();
    }, [reload]);
    return (
        <View style={styles.rootContainer}>
            {loader ? (
                <Loader />
            ) : (
                <React.Fragment>
                    <SettingsHeader myprofile={myprofile} flags={flags} />
                    <PagesList
                        flags={flags}
                        onRefresh={onRefresh}
                        refreshing={loader}
                    />
                </React.Fragment>
            )}
        </View>
    );
};

export default Settings;

const styles = StyleSheet.create({
    rootContainer: {
        flex: 1,
        backgroundColor: colors.white,
    },
});
