import {StyleSheet, View} from 'react-native';
import React, {useEffect, useRef, useState} from 'react';
import colors from '@constants/colors';
import AddressList from './components/list/AddressList';
import {useCancelToken} from 'src/utils/hooks/useCancelToken';
import {SUCCESS_CODE} from '@api/StatusCodes';
import {useLoader} from 'src/utils/hooks/useLoader';
// import CustomButton from '@button/CustomButton';
// import commonStyle from '@styles/commonStyle';
import Loader from '@components/Animation/Loader';
import {useNavigation} from '@react-navigation/native';
import UserDetailServices from '@services/UserDetailServices';
import {usePageReloader} from 'src/utils/hooks/usePageReloader';
import PropTypes from 'prop-types';
import DialogueBox from '@components/Modal/DialogueBox';
import {showToast} from 'src/helpers/utility';
import {useDispatch, useSelector} from 'react-redux';
import {
    getSelectedAddress,
    initSelectedAddress,
} from '@redux/slice/AddressSlice';
import PlusButton from './components/PlusButton';
import {useLocalization} from 'src/utils/hooks/useLocalization';

export default function SelectAddress(props) {
    // localization start
    const {t} = useLocalization();
    const dialogueBox = 'DialogueBox';

    // eslint-disable-next-line react/prop-types
    const screenName = props.route?.params?.screenName;
    const page = useRef(1);
    const source = useCancelToken();
    const dispatch = useDispatch();
    const navigation = useNavigation();
    const {reload} = usePageReloader('SelectAddress');
    const [loader, setLoader] = useLoader('address');
    const [addressListFinished, setAddressListFinished] = useState(false);
    const [isModalVisible, setModalVisible] = useState(false);
    const selectedAddress = useSelector(getSelectedAddress);
    const [addTobeDel, setAddTobeDel] = useState('');
    const [data, setData] = useState({
        address: [],
        addressCount: 0,
    });
    const dialogueboxObj = {
        title: t(`${dialogueBox}.delAddress`),
        showMessage: false,
    };

    const showDialogueBox = addTobeDel => {
        setAddTobeDel(addTobeDel);
        setModalVisible(true);
    };
    const closeDialogueBox = () => setModalVisible(false);

    const fetchAddress = async page => {
        try {
            // eslint-disable-next-line no-undef
            const formdata = new FormData();
            formdata.append('country_id', '1');
            formdata.append('limit', '10');
            formdata.append('page_no', page);

            const response = await UserDetailServices.user_address_listing(
                formdata,
                source,
            );

            if (response.data.success === SUCCESS_CODE) {
                setAddressListFinished(false);
                setData(prevState => ({
                    ...prevState,
                    address:
            page === 1
                ? response.data.data.result
                : prevState.address.concat(response.data.data.result),
                    addressCount: response.data.data.total_records,
                }));
            } else {
                setData(prevState => ({
                    ...prevState,
                    address: page === 1 ? [] : prevState.address,
                }));
                setAddressListFinished(true);
            }
        } catch (error) {
            setAddressListFinished(true);
            console.log(error, 'from catch block of fetchAddress');
        }
    };

    const onDelete = async () => {
        closeDialogueBox();
        try {
            // eslint-disable-next-line no-undef
            const formdata = new FormData();
            formdata.append('id', addTobeDel);
            formdata.append('country_id', '1');
            setAddressListFinished(true);
            const response = await UserDetailServices.delete_my_address(
                formdata,
                source,
            );
            setAddressListFinished(true);
            showToast(response.data.message);
            if (response.data.success === SUCCESS_CODE) {
                if (selectedAddress?.id === addTobeDel) {
                    dispatch(initSelectedAddress());
                }
                onMounted();
            }
        } catch (error) {
            console.log(error, 'from catch on Delete press');
        }
    };

    const onAddAddress = () => navigation.navigate('AddAddress', {});

    const onMounted = () => {
        page.current = 1;
        setLoader(true);
        fetchAddress(page.current).finally(() => {
            setLoader(false);
        });
    };

    const onEndReached = () => {
        if (!addressListFinished) {
            page.current += 1;
            fetchAddress(page.current);
        }
    };

    useEffect(() => {
        onMounted();
    }, [reload]);
    // if (loader) return <Loader />;
    return (
        <View style={styles.root}>
            {loader ? (
                <Loader />
            ) : (
                <AddressList
                    data={data?.address}
                    onEndReached={onEndReached}
                    finished={addressListFinished}
                    fetchAddress={fetchAddress}
                    showDialogueBox={showDialogueBox}
                    screenName={screenName}
                />
            )}
            {/* <View style={[commonStyle.absoluteWrapper]}>
                <CustomButton title={'Add Address'} onPress={onAddAddress} />
            </View> */}
            <PlusButton onAddAddress={onAddAddress} />
            <DialogueBox
                isVisible={isModalVisible}
                onCancelButton={closeDialogueBox}
                onClose={closeDialogueBox}
                onDangerButton={onDelete}
                title={dialogueboxObj.title}
                showMessage={dialogueboxObj.showMessage}
            />
        </View>
    );
}

SelectAddress.propTypes = {
    addressId: PropTypes.string,
};

const styles = StyleSheet.create({
    root: {
        flex: 1,
        backgroundColor: colors.white,
    },
});
