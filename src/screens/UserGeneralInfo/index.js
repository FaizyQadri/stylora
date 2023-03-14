import {StyleSheet, ScrollView} from 'react-native';
import React, {useEffect, useState} from 'react';
import colors from '@constants/colors';
import spacing from '@constants/spacing';
import {useLoader} from 'src/utils/hooks/useLoader';
import {useCancelToken} from 'src/utils/hooks/useCancelToken';
import UserDetailServices from '@services/UserDetailServices';
import {SUCCESS_CODE} from '@api/StatusCodes';
import Loader from '@components/Animation/Loader';
import fonts from '@constants/fonts';
import RenderHtml from 'react-native-render-html';
import {widthToDp} from '@constants/Responsive';
import PropTypes from 'prop-types';
import {showToast} from 'src/helpers/utility';

export default function UserGeneralInfo(props) {
    // eslint-disable-next-line react/prop-types
    const info_type = props.route?.params?.info_type;
    const source = useCancelToken();
    const [generalInfo, setGeneralInfo] = useState('');
    const [loader, setLoader] = useLoader('user_general_info');

    const fetchUserGeneralInfo = async () => {
        setLoader(true);
        try {
            // eslint-disable-next-line no-undef
            const formdata = new FormData();
            formdata.append('country_id', '1');
            formdata.append('info_type', info_type);
            const response = await UserDetailServices.user_general_info(
                formdata,
                source,
            );
            if (response.data.success === SUCCESS_CODE) {
                let generalInfo = response.data.data[0].value;
                setGeneralInfo(generalInfo);
            } else {
                showToast(response.data.message);
            }
        } catch (error) {
            console.log(error, 'from catch of on generalInfo');
        }
        setLoader(false);
    };

    const htmlSource = {
        html: `${generalInfo}`,
    };

    const onMounted = () => {
        fetchUserGeneralInfo();
    };

    useEffect(() => {
        onMounted();
    }, []);

    return (
        <ScrollView contentContainerStyle={styles.root}>
            {loader ? (
                <Loader />
            ) : (
                <React.Fragment>
                    <RenderHtml
                        contentWidth={widthToDp(100)}
                        source={htmlSource}
                    />
                </React.Fragment>
            )}
        </ScrollView>
    );
}

UserGeneralInfo.propTypes = {
    info_type: PropTypes.string,
};

const styles = StyleSheet.create({
    root: {
        flexGrow: 1,
        backgroundColor: colors.white,
        padding: spacing.SIDE_SPACING,
    },
    text: {
        color: colors.black,
        ...fonts.quicksandMedium12,
    },
});
