import {StyleSheet, View} from 'react-native';
import React from 'react';
import PropTypes from 'prop-types';
import Modal from 'react-native-modal';

const LoaderWrapper = ({
    wrapperType = 'none',
    children,
    rootWrapperStyle,
    modalStyle,
    isVisible,
}) => {
    return wrapperType === 'modal' ? (
        <Modal
            useNativeDriver
            useNativeDriverForBackdrop
            isVisible={isVisible}
            style={[styles.modal, modalStyle]}>
            {children}
        </Modal>
    ) : (
        <View style={[styles.rootWrapper, rootWrapperStyle]}>{children}</View>
    );
};

export default LoaderWrapper;

LoaderWrapper.propTypes = {
    wrapperType: PropTypes.string,
    children: PropTypes.element,
    rootWrapperStyle: PropTypes.object,
    modalStyle: PropTypes.object,
    isVisible: PropTypes.bool,
};

const styles = StyleSheet.create({
    modal: {
        margin: 0,
        flex: 1,
        justifyContent: 'flex-start',
        alignItems: 'flex-start',
        width: '100%',
    },
    rootWrapper: {
        flex: 1,
        width: '100%',
    },
});
