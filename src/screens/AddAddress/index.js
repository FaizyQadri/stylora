import {FlatList, StyleSheet, Text, View} from 'react-native';
import React, {useEffect, useRef, useState} from 'react';
import CustomInput from '@textinputs/CustomInput';
import CustomButton from '@button/CustomButton';
import commonStyle from '@styles/commonStyle';
import fonts from '@constants/fonts';
import colors from '@constants/colors';
import spacing from '@constants/spacing';
import CustomSwitch from './components/CustomSwitch';
import DropDown from '@components/DropDown';
import {heightToDp} from '@constants/Responsive';
import {useNavigation} from '@react-navigation/native';
import {useCancelToken} from 'src/utils/hooks/useCancelToken';
import {SUCCESS_CODE} from '@api/StatusCodes';
import {regex} from '@constants/regex';
import UserDetailServices from '@services/UserDetailServices';
import {usePageReloader} from 'src/utils/hooks/usePageReloader';
import PropTypes from 'prop-types';
import {showToast} from 'src/helpers/utility';
import {useLoader} from 'src/utils/hooks/useLoader';
import {useLocalization} from 'src/utils/hooks/useLocalization';

const AddAddress = props => {
    // localization start
    const {t} = useLocalization();
    const screenName = 'AddAddress';
    const common = 'Common';

    let {addressDetails} = !!props.route?.params ? props.route?.params : '';
    const update_id = addressDetails?.id;
    const [stateData, setStateData] = useState({
        state: [],
        stateCount: -1,
    });

    const [stateListFinished, setStateListFinished] = useState(false);
    const page = useRef(0);
    const {reloadPrevScreen: setMyAddress} = usePageReloader(
        'AddAddress',
        'SelectAddress',
    );
    const [updateLoader, setUpdateLoader] = useLoader('update');
    const [stateDropDown, setstateDropDown] = useLoader('dropDownLoader');
    const source = useCancelToken();
    const navigation = useNavigation();
    const [isEnabled, setIsEnabled] = useState(
        addressDetails?.default_address === '1' ? true : false,
    );

    const [addAddress, setAddAddress] = useState({
        userName: addressDetails?.address_name ?? '',
        mobile: addressDetails?.mobile_no ?? '',
        flat: addressDetails?.flat ?? '',
        area: addressDetails?.area ?? '',
        landmark: addressDetails?.land_mark ?? '',
        pincode: addressDetails?.pincode ?? '',
        city: addressDetails?.city_name ?? '',
        state: addressDetails?.state?.id ?? '',
        default_address: addressDetails?.default_address ?? '',
    });

    const [error, setError] = useState({
        userName: '',
        mobile: '',
        flat: '',
        area: '',
        landmark: '',
        pincode: '',
        city: '',
        state: '',
    });

    const [selectedState, setSelectedState] = useState({
        id: addressDetails?.state?.id ?? '',
        state_name: addressDetails?.state_name ?? '',
    });

    const [selectedIndex, setSelectedIndex] = useState(-1);

    const pincodeCheckRef = useRef(null);

    const onSelect = (item, index) => {
        setSelectedState({
            ...selectedState,
            id: item?.id,
            state_name: item?.state_name,
        });
        setSelectedIndex(index);
        setAddAddress({...addAddress, state: item?.id});
        setError({...error, state: ''});
    };

    const [startFormValidation, setStartFormValidation] = useState(false);

    const showUserNameError =
    !!error.userName && startFormValidation ? true : false;

    const showPhoneNumberError =
    !!error.mobile && startFormValidation ? true : false;

    const showBuildingNameError =
    !!error.flat && startFormValidation ? true : false;

    const showAreaError = !!error.area && startFormValidation ? true : false;

    const showLandmarkError =
    !!error.landmark && startFormValidation ? true : false;

    const showPincodeError =
    !!error.pincode && startFormValidation ? true : false;

    const showCityError = !!error.city && startFormValidation ? true : false;

    const showStateError = !!error.state && startFormValidation ? true : false;

    const handleFormValidation = () => {
        let isValid = true;
        const {userName, mobile, flat, area, landmark, pincode, city, state} =
      addAddress;
        const {id = ''} = selectedState;
        const cloneError = Object.assign({}, error);

        if (!userName) {
            isValid = false;
            cloneError.userName = t(`${common}.errors.enterUserName`);
        } else {
            cloneError.userName = '';
        }

        if (!mobile) {
            isValid = false;
            cloneError.mobile = t(`${common}.errors.enterPhoneNumber`);
        } else if (!regex.phoneNumber.test(mobile)) {
            isValid = false;
            cloneError.mobile = t(`${common}.errors.invalidPhoneNumber`);
        } else {
            cloneError.mobile = '';
        }

        if (!flat) {
            isValid = false;
            cloneError.flat = t(`${screenName}.errors.enterHouseNo`);
        } else {
            cloneError.flat = '';
        }

        if (!area) {
            isValid = false;
            cloneError.area = t(`${screenName}.errors.enterAreaDetails`);
        } else {
            cloneError.area = '';
        }

        if (!landmark) {
            isValid = false;
            cloneError.landmark = t(`${screenName}.errors.enterLandmark`);
        } else {
            cloneError.landmark = '';
        }

        if (!pincode) {
            isValid = false;
            cloneError.pincode = t(`${screenName}.errors.enterPincode`);
        } else if (pincode.length < 6) {
            cloneError.pincode = t(`${screenName}.errors.pincodeLenErr`);
        } else {
            cloneError.pincode = '';
        }

        if (!city) {
            isValid = false;
            cloneError.city = t(`${screenName}.errors.enterCity`);
        } else {
            cloneError.city = '';
        }

        if (!id || !state) {
            isValid = false;
            cloneError.state = t(`${screenName}.errors.selectState`);
        } else {
            cloneError.state = '';
        }

        setStartFormValidation(true);
        setError(cloneError);
        return isValid;
    };

    const onAddAddress = async () => {
        const canMakeNetworkRequest = handleFormValidation();
        if (!canMakeNetworkRequest) return;
        setUpdateLoader(true);
        try {
            // eslint-disable-next-line no-undef
            const formdata = new FormData();
            formdata.append('address_name', addAddress.userName);
            formdata.append('mobile_no', addAddress.mobile);
            formdata.append('flat', addAddress.flat);
            formdata.append('area', addAddress.area);
            formdata.append('land_mark', addAddress.landmark);
            formdata.append('pincode', addAddress.pincode);
            formdata.append('city_name', addAddress.city);
            formdata.append('state_id', selectedState.id);
            formdata.append('default_address', isEnabled ? '1' : '0');
            formdata.append('country_id', '1');
            const response = await UserDetailServices.user_add_address(
                formdata,
                source,
            );
            showToast(response.data.message);
            if (response.data.success === SUCCESS_CODE) {
                navigation.goBack();
                setMyAddress();
            }
        } catch (error) {
            console.log(error, 'from catch of onAddAddress method');
        }
        setUpdateLoader(false);
    };

    const onUpdate = async () => {
        const canMakeNetworkRequest = handleFormValidation();
        if (!canMakeNetworkRequest) return;
        setUpdateLoader(true);
        try {
            // eslint-disable-next-line no-undef
            const formdata = new FormData();
            formdata.append('id', update_id);
            formdata.append('address_name', addAddress.userName);
            formdata.append('mobile_no', addAddress.mobile);
            formdata.append('flat', addAddress.flat);
            formdata.append('area', addAddress.area);
            formdata.append('land_mark', addAddress.landmark);
            formdata.append('pincode', addAddress.pincode);
            formdata.append('city_name', addAddress.city);
            formdata.append('state_id', selectedState?.id);
            formdata.append('default_address', isEnabled ? '1' : '0');
            formdata.append('country_id', '1');

            const response = await UserDetailServices.update_my_address(
                formdata,
                source,
            );

            showToast(response.data.message);
            if (response.data.success === SUCCESS_CODE) {
                setMyAddress();
                navigation.goBack();
            }
            // console.log(JSON.stringify(response.data, undefined, 4));
        } catch (error) {
            console.log(error, 'from catch of on Update Address method');
        }
        setUpdateLoader(false);
    };

    const fetchState = async page => {
        try {
            setstateDropDown(true);
            // eslint-disable-next-line no-undef
            const formdata = new FormData();
            formdata.append('limit', '100');
            formdata.append('page_no', page);
            formdata.append('country_id', '1');
            const response = await UserDetailServices.state_listing(formdata, source);
            if (response.data.success === SUCCESS_CODE) {
                setStateListFinished(false);
                setStateData(prevState => ({
                    ...prevState,
                    state:
            page === 1
                ? response.data.data.result
                : prevState.state.concat(response.data.data.result),
                    stateCount: response.data.data.total_records,
                }));
            } else {
                setStateData(prevState => ({
                    ...prevState,
                    state: page === 1 ? [] : prevState.state,
                }));
                setStateListFinished(true);
                setstateDropDown(false);
            }
        } catch (error) {
            setStateListFinished(true);
            setstateDropDown(false);
            console.log(error, 'from catch of on fetching State');
        }
    };

    const fetchCity = async () => {
        if (addressDetails && pincodeCheckRef.current === null)
            return (pincodeCheckRef.current = 1);
        try {
            // eslint-disable-next-line no-undef
            const formdata = new FormData();
            formdata.append('pin_code', addAddress.pincode);
            formdata.append('country_id', '1');
            const response = await UserDetailServices.get_pincode_data(
                formdata,
                source,
            );
            if (response.data.success === SUCCESS_CODE) {
                let city = response.data.data.city;
                let state = response.data.data.state;
                let selectedStateIndex = stateData.state.findIndex(
                    item => item.state_name === state,
                );
                setAddAddress({
                    ...addAddress,
                    city,
                    state: state,
                });
                setSelectedIndex(selectedStateIndex);
                setSelectedState(stateData.state[selectedStateIndex]);
            } else {
                setAddAddress({
                    ...addAddress,
                });
            }
        } catch (error) {
            console.log(error, 'from catch of on fetching city');
        }
    };

    useEffect(() => {
        if (!startFormValidation) return;
        handleFormValidation();
    }, [addAddress, selectedState]);

    useEffect(() => {
        if (addAddress.pincode.length >= 6) {
            fetchCity();
        }
    }, [addAddress.pincode]);

    const onEndReached = () => {
        if (!stateListFinished) {
            page.current += 1;
            fetchState(page.current);
        }
    };

    useEffect(() => {
        if (!!stateData.state && addressDetails?.state_id) {
            let selectedStateIndex = stateData.state.findIndex(
                item => item.id === addressDetails?.state_id,
            );
            setSelectedIndex(selectedStateIndex);
        }
        setSelectedState({
            ...selectedState,
            id: addressDetails?.state?.id,
            state_name: addressDetails?.state?.state_name,
        });
        if (stateData.stateCount !== stateData.state.length) return;
    }, [stateData.state]);

    useEffect(() => {
        page.current += 1;
        fetchState(page.current);
    }, [stateData.state]);

    const toggleSwitch = () => setIsEnabled(pvState => !pvState);

    const onChangeText = (name, value) => {
        setAddAddress({...addAddress, [name]: value});
    };
    const renderItem = () => {
        return (
            <View style={styles.main}>
                <Text style={styles.textStyle}>{'Contact Information'}</Text>
                <CustomInput
                    value={addAddress.userName}
                    name={'userName'}
                    placeholder={t(`${screenName}.enterAddressName`)}
                    onChangeText={onChangeText}
                    errorStyle={showUserNameError ? styles.errorMessageStyle : {}}
                    showErrorField={showUserNameError}
                    errorMessage={error.userName}
                />
                <CustomInput
                    value={addAddress.mobile}
                    placeholder={t(`${screenName}.enterMobileNo`)}
                    keyboardType={'numeric'}
                    inputType={'phoneNumber'}
                    name={'mobile'}
                    maxLength={10}
                    onChangeText={onChangeText}
                    errorStyle={[
                        styles.customStyle,
                        showPhoneNumberError && styles.errorMessageStyle,
                    ]}
                    showErrorField={showPhoneNumberError}
                    errorMessage={error.mobile}
                />
                <Text style={styles.textStyle}>{'Shipping Address'}</Text>
                <CustomInput
                    value={addAddress.flat}
                    name={'flat'}
                    placeholder={t(`${screenName}.enterHouseNo`)}
                    onChangeText={onChangeText}
                    errorStyle={showBuildingNameError ? styles.errorMessageStyle : {}}
                    showErrorField={showBuildingNameError}
                    errorMessage={error.flat}
                />
                <CustomInput
                    value={addAddress.area}
                    name={'area'}
                    placeholder={t(`${screenName}.enterLocality`)}
                    onChangeText={onChangeText}
                    errorStyle={showAreaError ? styles.errorMessageStyle : {}}
                    showErrorField={showAreaError}
                    errorMessage={error.area}
                />
                <CustomInput
                    value={addAddress.landmark}
                    name={'landmark'}
                    placeholder={t(`${screenName}.enterLandmark`)}
                    onChangeText={onChangeText}
                    errorStyle={showLandmarkError ? styles.errorMessageStyle : {}}
                    showErrorField={showLandmarkError}
                    errorMessage={error.landmark}
                />
                <View style={styles.wrapper}>
                    <View style={styles.wrap}>
                        <CustomInput
                            value={addAddress.pincode}
                            name={'pincode'}
                            placeholder={t(`${screenName}.pincode`)}
                            keyboardType={'numeric'}
                            onChangeText={onChangeText}
                            maxLength={6}
                            inputType={'pincode'}
                            errorStyle={showPincodeError ? styles.errorMessageStyle : {}}
                            showErrorField={showPincodeError}
                            errorMessage={error.pincode}
                        />
                    </View>
                    <View style={styles.wrap}>
                        <CustomInput
                            value={addAddress.city}
                            name={'city'}
                            placeholder={t(`${screenName}.cityName`)}
                            keyboardType={'default'}
                            onChangeText={onChangeText}
                            inputType={'city'}
                            errorStyle={[
                                styles.customStyle,
                                showCityError && styles.errorMessageStyle,
                            ]}
                            showErrorField={showCityError}
                            errorMessage={error.city}
                        />
                    </View>
                </View>
                <DropDown
                    loader={stateDropDown}
                    selectedState={selectedState?.state_name}
                    setSelectedState={setSelectedState}
                    selectedIndex={selectedIndex}
                    setSelectedIndex={setSelectedIndex}
                    data={stateData.state ?? []}
                    onSelect={onSelect}
                    onEndReached={onEndReached}
                    finished={stateListFinished}
                    containerStyle={showStateError && styles.errorMessageStyle}
                    showErrorField={showStateError}
                    errorMessage={error.state}
                />
                <View style={styles.toggleWrapper}>
                    <CustomSwitch
                        toggleSwitch={toggleSwitch}
                        isEnabled={isEnabled}
                        text={t(`${screenName}.setDefaultAddress`)}
                    />
                </View>
                <View style={styles.bottomButtonWrapper}>
                    <CustomButton
                        title={
                            !!addressDetails
                                ? t(`${screenName}.updateAddressBtn`)
                                : t(`${screenName}.addAddressBtn`)
                        }
                        onPress={!!addressDetails ? onUpdate : onAddAddress}
                        loader={updateLoader}
                    />
                </View>
            </View>
        );
    };
    return (
        <View style={commonStyle.root}>
            <FlatList
                data={[1]}
                contentContainerStyle={styles.contentContainer}
                showsVerticalScrollIndicator={false}
                renderItem={renderItem}
                keyboardShouldPersistTaps="always"
                scrollEnabled
                automaticallyAdjustKeyboardInsets
            />
        </View>
    );
};

AddAddress.propTypes = {
    route: PropTypes.object,
};

export default AddAddress;

const styles = StyleSheet.create({
    main: {
        height: '100%',
    },
    textStyle: {
        color: colors.black,
        marginVertical: heightToDp(1),
        ...fonts.quicksandBold16,
    },
    contentContainer: {
        flexGrow: 1,
        paddingHorizontal: spacing.SIDE_SPACING,
    },
    errorMessageStyle: {
        borderWidth: 0.9,
        borderColor: colors.red,
    },
    wrap: {
        flex: 0.48,
    },
    wrapper: {
        flexDirection: 'row',
        justifyContent: 'space-between',
    },
    toggleWrapper: {
        marginTop: spacing.ICON_PADDING,
    },
    bottomButtonWrapper: {
        flex: 1,
        justifyContent: 'flex-end',
    },
    customStyle: {
        backgroundColor: colors.white,
        width: '100%',
        flexDirection: 'row',
    },
});
