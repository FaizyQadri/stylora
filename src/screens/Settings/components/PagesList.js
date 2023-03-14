import {FlatList, StyleSheet, Text, View} from 'react-native';
import React, {useCallback, useState} from 'react';
import PagesCard from './PagesCard';
import spacing from '@constants/spacing';
import CustomButton from '@components/Button/CustomButton';
import fonts from '@constants/fonts';
import colors from '@constants/colors';
import DeviceInfo from 'react-native-device-info';
import {useNavigation} from '@react-navigation/native';
import PropTypes from 'prop-types';
import {useDispatch} from 'react-redux';
import {logoutMyUser, showToast} from 'src/helpers/utility';
import {useCancelToken} from 'src/utils/hooks/useCancelToken';
import {useLoader} from 'src/utils/hooks/useLoader';
import UserDetailServices from '@services/UserDetailServices';
import {SUCCESS_CODE} from '@api/StatusCodes';
import Loader from '@components/Animation/Loader';
import DialogueBox from '@components/Modal/DialogueBox';
import {heightToDp} from '@constants/Responsive';
import {useLocalization} from 'src/utils/hooks/useLocalization';

const PagesList = ({flags, onRefresh, refreshing}) => {
    // localization start
    const {t} = useLocalization();
    const screenName = 'Settings';
    const dialogueBox = 'DialogueBox';
    const common = 'Common';

    const VersionText = `${t(`${common}.appVersion`)}${DeviceInfo.getVersion()}`;
    const source = useCancelToken();
    const dispatch = useDispatch();
    const [loader, setLoader] = useLoader('delete_my_account');
    const [isModalVisible, setModalVisible] = useState({
        type: '',
        status: false,
    });

    const dialogueboxConfig = {
        logout: {
            title: t(`${dialogueBox}.logoutApp`),
            showMessage: false,
            onDangerButton: () => onLogout(),
            rightBtnText: t(`${dialogueBox}.logout`),
        },
        delete: {
            title: t(`${dialogueBox}.delAcc`),
            message: t(`${dialogueBox}.delAccMsg`),
            showMessage: true,
            onDangerButton: () => onDeleteUser(),
            rightBtnText: t(`${dialogueBox}.delete`),
        },
    };
    const pages = [
        {
            id: 1,
            screenName: 'MyOrders',
            title: t(`${screenName}.pages.myOrders`),
            flag: flags?.my_orders,
        },
        {
            id: 2,
            screenName: 'SelectAddress',
            title: t(`${screenName}.pages.myAddress`),
            flag: flags?.my_addresses,
        },
        {
            id: 3,
            screenName: 'Offers',
            title: t(`${screenName}.pages.offers`),
            flag: flags?.offers,
        },
        {
            id: 4,
            screenName: 'ChangePassword',
            title: t(`${screenName}.pages.changePass`),
            flag: flags?.change_password,
        },
        {
            id: 5,
            screenName: 'UserGeneralInfo',
            title: t(`${screenName}.pages.whoWeAre`),
            flag: flags?.who_we_are,
            info_type: 'about_us',
            heading: t(`${screenName}.pages.whoWeAre`),
        },
        {
            id: 6,
            screenName: 'UserGeneralInfo',
            title: t(`${screenName}.pages.help`),
            flag: flags?.help_and_support,
            info_type: 'help_and_support',
            heading: t(`${screenName}.pages.help`),
        },
        {
            id: 7,
            screenName: 'UserGeneralInfo',
            title: t(`${screenName}.pages.terms`),
            flag: flags?.terms_and_condition,
            info_type: 'terms_and_condition',
            heading: t(`${screenName}.pages.terms`),
        },
        {
            id: 8,
            screenName: 'UserGeneralInfo',
            title: t(`${screenName}.pages.privacy`),
            flag: flags?.privacy_policy,
            info_type: 'privacy_policy',
            heading: t(`${screenName}.pages.privacy`),
        },
        {
            id: 9,
            screenName: '',
            title: t(`${screenName}.pages.delAcc`),
            flag: flags?.delete_user,
            delete: 'delete',
        },
    ];
    const navigation = useNavigation();
    const navigateMeTo = (screen, info_type, heading) =>
        screen && navigation.navigate(screen, info_type, heading);
    const renderItem = useCallback(
        ({item}) =>
            item.flag && (
                <PagesCard
                    screenName={item.screenName}
                    title={item.title}
                    onPress={() =>
                        item.delete
                            ? showDialogueBox('delete')
                            : navigateMeTo(item.screenName, {
                                info_type: item.info_type,
                                heading: item.heading,
                            })
                    }
                />
            ),
        [flags],
    );

    const onLogout = () => logoutMyUser(dispatch);

    const onDeleteUser = async () => {
        closeDialogueBox();
        try {
            // eslint-disable-next-line no-undef
            const formdata = new FormData();

            formdata.append('country_id', '1');
            setLoader(true);
            const response = await UserDetailServices.delete_my_account(
                formdata,
                source,
            );
            setLoader(false);
            showToast(response.data.message);
            if (response.data.success === SUCCESS_CODE) {
                onLogout();
            }
        } catch (error) {
            console.log(error, 'from catch of onLogin method');
        }
    };
    const showDialogueBox = type => setModalVisible({type, status: true});
    const closeDialogueBox = () => setModalVisible({type: '', status: false});
    if (loader) return <Loader />;
    return (
        <React.Fragment>
            <FlatList
                data={pages}
                renderItem={renderItem}
                onRefresh={onRefresh}
                refreshing={refreshing}
                contentContainerStyle={styles.contentContainerStyle}
                ListFooterComponentStyle={styles.listFooterStyle}
                showsVerticalScrollIndicator={false}
                ListFooterComponent={() => {
                    return (
                        <View style={styles.bottomContainer}>
                            <Text style={styles.versionText}>{VersionText}</Text>
                            {flags?.logout && (
                                <CustomButton
                                    title={t(`${dialogueBox}.logout`)}
                                    btnWrapperStyle={styles.btnWrapperStyle}
                                    onPress={() => showDialogueBox('logout')}
                                />
                            )}
                        </View>
                    );
                }}
            />
            <DialogueBox
                isVisible={isModalVisible.status}
                title={dialogueboxConfig[isModalVisible.type]?.title}
                showMessage={dialogueboxConfig[isModalVisible.type]?.showMessage}
                message={dialogueboxConfig[isModalVisible.type]?.message}
                onClose={closeDialogueBox}
                onCancelButton={closeDialogueBox}
                onDangerButton={dialogueboxConfig[isModalVisible.type]?.onDangerButton}
                rightBtnText={dialogueboxConfig[isModalVisible.type]?.rightBtnText}
            />
        </React.Fragment>
    );
};

PagesList.propTypes = {
    flags: PropTypes.object,
    onRefresh: PropTypes.func,
    refreshing: PropTypes.bool,
};

export default PagesList;

const styles = StyleSheet.create({
    contentContainerStyle: {
        paddingHorizontal: spacing.SIDE_SPACING,
        flexGrow: 1,
    },
    versionText: {
        color: colors.black,
        opacity: 0.43,
        ...fonts.quicksandMedium14,
        justifyContent: 'flex-end',
        alignItems: 'center',
        marginVertical: heightToDp(2),
    },
    btnWrapperStyle: {
    // paddingHorizontal: size.CUSTOM_BUTTON_SIDE_SPACING + spacing.SIDE_SPACING,
    },
    listFooterStyle: {
        flex: 1,
    },
    bottomContainer: {
        flex: 1,
        justifyContent: 'flex-end',
        alignItems: 'center',
    },
});
