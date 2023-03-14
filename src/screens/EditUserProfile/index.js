/* eslint-disable react/prop-types */
import {ImageBackground, StyleSheet, Text, View} from 'react-native';
import React, {useEffect, useState} from 'react';
import size from '@constants/size';
import colors from '@constants/colors';
import {heightToDp, widthToDp} from '@constants/Responsive';
import fonts from '@constants/fonts';
import staticimages from '@constants/staticimages';
import CustomInput from '@components/TextInput/CustomInput';
import CustomButton from '@components/Button/CustomButton';
import {useNavigation} from '@react-navigation/native';
import UserDetailServices from '@services/UserDetailServices';
import {SUCCESS_CODE} from '@api/StatusCodes';
import {useCancelToken} from 'src/utils/hooks/useCancelToken';
import {ScrollView} from 'react-native';
import {usePageReloader} from 'src/utils/hooks/usePageReloader';
import spacing from '@constants/spacing';
import Loader from '@components/Animation/Loader';
import {useLoader} from 'src/utils/hooks/useLoader';
import {showToast} from 'src/helpers/utility';
import {useLocalization} from 'src/utils/hooks/useLocalization';

const CIRCLE_SIZE = Math.round(widthToDp(18));
const EditUserProfile = props => {
    // localization start
    const {t} = useLocalization();
    const screenName = 'EditUserProfile';
    const common = 'Common';

    const {reloadPrevScreen} = usePageReloader(null, 'Settings');
    const {initials, userName} = props.route?.params;

    const [profile, setProfile] = useState({
        userName: !!props ? props.route?.params?.myprofile?.name : '',
        email: !!props ? props.route?.params?.myprofile?.email : '',
        phone: !!props ? props.route?.params?.myprofile?.phone : '',
    });
    const [error, setError] = useState({
        userName: '',
    });
    const [startFormValidation, setStartFormValidation] = useState(false);

    const showUserNameError =
    !!error.userName && startFormValidation ? true : false;

    const handleFormValidation = () => {
        let isValid = true;
        const {userName} = profile;
        const cloneError = Object.assign({}, error);

        if (!userName) {
            isValid = false;
            cloneError.userName = t(`${common}.errors.enterUserName`);
        } else if (userName.length > 15) {
            isValid = false;
            cloneError.userName = t(`${common}.errors.usernameLengthErr`);
        } else {
            cloneError.userName = '';
        }
        setStartFormValidation(true);
        setError(cloneError);
        return isValid;
    };

    const source = useCancelToken();
    const [loader, setLoader] = useLoader('update_profile');
    const navigation = useNavigation();

    const onUpdateProfile = async () => {
        const canMakeNetworkRequest = handleFormValidation();
        if (!canMakeNetworkRequest) return;

        try {
            // eslint-disable-next-line no-undef
            const formdata = new FormData();
            formdata.append('name', profile.userName);
            formdata.append('country_id', '1');
            setLoader(true);
            const response = await UserDetailServices.update_my_profile(
                formdata,
                source,
            );
            setLoader(false);

            showToast(response.data.message);
            if (response.data.success === SUCCESS_CODE) {
                navigation.goBack();
                reloadPrevScreen();
            }
        } catch (error) {
            console.log(error, 'from catch of on Update Address method');
        }
    };

    const onChangeText = (name, value) => {
        setProfile({...profile, [name]: value});
    };

    useEffect(() => {
        if (!startFormValidation) return;
        handleFormValidation();
    }, [profile.userName]);

    return (
        <ScrollView contentContainerStyle={styles.rootContainer}>
            {loader ? (
                <Loader />
            ) : (
                <React.Fragment>
                    <View style={styles.wrapper}>
                        <ImageBackground
                            style={styles.bgImage}
                            source={staticimages.fashionHeader}>
                            <View style={styles.circleContainer}>
                                <Text style={styles.profileShort}>{initials}</Text>
                            </View>
                            <View style={styles.container}>
                                <Text style={styles.userName}>{userName}</Text>
                            </View>
                        </ImageBackground>
                    </View>
                    <View style={styles.padding}>
                        <CustomInput
                            value={profile.userName}
                            name={'userName'}
                            onChangeText={onChangeText}
                            placeholder={t(`${screenName}.enterUserName`)}
                            errorStyle={showUserNameError ? styles.errorMessageStyle : {}}
                            showErrorField={showUserNameError}
                            errorMessage={error.userName}
                        />
                        <CustomInput
                            value={profile.email}
                            editable={false}
                            errorStyle={styles.nonEditableText}
                            placeholderTextColor={colors.red}
                            {...{color: colors.grey}}
                        />
                        <CustomInput
                            value={profile.phone}
                            editable={false}
                            errorStyle={styles.nonEditableText}
                            {...{color: colors.grey}}
                        />
                    </View>
                    <View style={styles.empty} />
                    <CustomButton
                        title={t(`${screenName}.updateUserName`)}
                        onPress={onUpdateProfile}
                    />
                </React.Fragment>
            )}
        </ScrollView>
    );
};

export default EditUserProfile;

const styles = StyleSheet.create({
    wrapper: {
        height: size.SETTINGS_HEADER_HEIGHT,
        marginBottom: heightToDp(3),
    },
    rootContainer: {
        flexGrow: 1,
        backgroundColor: colors.white,
    },
    bgImage: {
        width: '100%',
        height: '100%',
        justifyContent: 'flex-end',
        alignItems: 'center',
    },
    circleContainer: {
        backgroundColor: colors.lightSalmon,
        height: CIRCLE_SIZE,
        width: CIRCLE_SIZE,
        borderRadius: CIRCLE_SIZE / 2,
        justifyContent: 'center',
        alignItems: 'center',
    },
    profileShort: {
        ...fonts.quicksandMedium27,
        color: colors.white,
    },
    userName: {
        ...fonts.quicksandMedium18,
        color: colors.black,
        marginRight: widthToDp(3),
    },
    container: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: heightToDp(4),
        marginTop: heightToDp(2),
    },
    padding: {
        paddingHorizontal: spacing.SIDE_SPACING,
    },
    empty: {
        flex: 1,
    },
    errorMessageStyle: {
        borderWidth: 0.9,
        borderColor: colors.red,
    },
    nonEditableText: {
        borderColor: colors.grey,
    },
});
