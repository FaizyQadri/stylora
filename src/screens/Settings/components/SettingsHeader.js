import {ImageBackground, StyleSheet, Text, View} from 'react-native';
import React from 'react';
import size from '@constants/size';
import staticimages from '@constants/staticimages';
import colors from '@constants/colors';
import {heightToDp, widthToDp} from '@constants/Responsive';
import fonts from '@constants/fonts';
import EditIcon from '@assets/svg/EditIcon';
import PropTypes from 'prop-types';
import {TouchableOpacity} from 'react-native';
import {useNavigation} from '@react-navigation/native';

const CIRCLE_SIZE = Math.round(widthToDp(18));
const EDIT_ICON_SIZE = widthToDp(5);
const SettingsHeader = ({myprofile, flags}) => {
    let userName = myprofile?.name;
    let initials = '';
    const fullName = userName?.split(' ');
    if (fullName?.length > 1) {
        initials =
      fullName.shift().charAt(0).toUpperCase() +
      fullName.pop().charAt(0).toUpperCase();
    } else {
        initials = fullName?.shift().charAt(0).toUpperCase();
    }

    const navigation = useNavigation();
    const navigateMeTo = (screen, myprofile, initials, userName) =>
        screen && navigation.navigate(screen, myprofile, initials, userName);
    const onEdit = () => {
        navigateMeTo('EditUserProfile', {myprofile, initials, userName});
    };

    return (
        <View style={styles.wrapper}>
            <ImageBackground
                style={styles.bgImage}
                source={staticimages.fashionHeader}>
                <View style={styles.circleContainer}>
                    <Text style={styles.profileShort}>{initials}</Text>
                </View>
                <View style={styles.container}>
                    <Text style={styles.userName}>{userName}</Text>
                    {flags.edit_user && (
                        <TouchableOpacity onPress={onEdit}>
                            <EditIcon width={EDIT_ICON_SIZE} height={EDIT_ICON_SIZE} />
                        </TouchableOpacity>
                    )}
                </View>
            </ImageBackground>
        </View>
    );
};

SettingsHeader.propTypes = {
    myprofile: PropTypes.object,
    flags: PropTypes.object,
};

export default SettingsHeader;

const styles = StyleSheet.create({
    wrapper: {
        height: size.SETTINGS_HEADER_HEIGHT,
        // borderWidth: 1,
        marginBottom: heightToDp(3),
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
});
