import {
    ActivityIndicator,
    FlatList,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from 'react-native';
import React, {useCallback, useEffect, useState} from 'react';
import fonts from '@constants/fonts';
import colors from '@constants/colors';
import DropDownArrow from '@assets/svg/DropDownArrow';
import {heightToDp, widthToDp} from '@constants/Responsive';
import ListItem from './ListItem';
import spacing from '@constants/spacing';
import PropTypes from 'prop-types';
import HomeServices from '@services/HomeServices';
import {useCancelToken} from 'src/utils/hooks/useCancelToken';
import {SUCCESS_CODE} from '@api/StatusCodes';
import Animated, {
    interpolate,
    useAnimatedStyle,
    useSharedValue,
    withTiming,
} from 'react-native-reanimated';
import {useNavigation} from '@react-navigation/native';
import {isArray} from 'lodash';
const DROPDOWN_ICON_SIZE = widthToDp(3);
const V_PADDING = heightToDp(2.5);
const CategoriesCard = ({category_name, category_id, subCategoryName}) => {
    const defaultItem = [
        {
            id: '',
            sub_category_name: 'All',
        },
    ];
    const [loader, setLoader] = useState(false);
    const navigation = useNavigation();
    const rotate = useSharedValue(0);
    const source = useCancelToken();
    const [subCategory, setSubCategory] = useState({});
    const [collapsed, setCollapsed] = useState(false);
    const showListHeader = subCategory[category_id]?.data.length > 0;
    const subCategoryData = isArray(subCategory[category_id]?.data)
        ? [...subCategory[category_id]?.data]
        : [];
    const takeMeToProductListing = useCallback(
        item => {
            let addFormData = {};
            let heading = '';
            if (item.sub_category_name === 'All') {
                addFormData['category_id'] = category_id;
                heading = category_name;
            } else {
                addFormData['sub_category_id'] = item.id;
                heading = item.sub_category_name;
            }
            navigation.navigate('Products', {
                addFormData,
                heading,
            });
        },
        [subCategory],
    );
    const renderItem = useCallback(
        ({item, index}) => (
            <ListItem
                index={index}
                sub_category_name={item.sub_category_name}
                onSubCategoryClick={() => takeMeToProductListing(item)}
            />
        ),
        [subCategory],
    );
    const onToggle = () => {
        setCollapsed(!collapsed);
        if (!collapsed && !subCategory[category_id]) {
            fetchSubCategories();
        }
    };

    const fetchSubCategories = async () => {
        setLoader(true);
        try {
            // eslint-disable-next-line no-undef
            const formdata = new FormData();
            formdata.append('category_id', category_id);
            formdata.append('country_id', '1');
            const response = await HomeServices.sub_category_list(
                formdata,
                source,
            );
            if (response.data.success === SUCCESS_CODE) {
                setSubCategory(pvState => ({
                    ...pvState,
                    [category_id]: {
                        data: [...defaultItem, ...response.data.data.result],
                    },
                }));
            } else {
                setSubCategory(pvState => ({
                    ...pvState,
                    [category_id]: {data: [...defaultItem]},
                }));
            }
        } catch (error) {
            console.log(error, 'from catch block of fetchSubCategories');
        }
        setLoader(false);
    };

    const rStyle = useAnimatedStyle(() => {
        const deg = interpolate(rotate.value, [0, 1], [0, 180]);
        return {
            transform: [{rotate: `${deg}deg`}],
        };
    }, []);

    useEffect(() => {
        rotate.value = collapsed ? withTiming(1) : withTiming(0);
    }, [collapsed]);

    return (
        <View style={styles.cardContainer}>
            <TouchableOpacity style={styles.btn} onPress={onToggle}>
                <View style={styles.rowcontainer}>
                    <View style={styles.headerContainer}>
                        <Text style={styles.title}>{category_name}</Text>
                        {!!subCategoryName && (
                            <Text
                                style={styles.subCategoryText}
                                numberOfLines={1}
                                ellipsizeMode={'tail'}>
                                {subCategoryName}
                            </Text>
                        )}
                        {/* <Text style={styles.typesText}>
                            {'Casual, Formal, Jeans, Joggers, Shorts '}
                        </Text> */}
                    </View>
                    {loader ? (
                        <ActivityIndicator
                            color={colors.black}
                            size={'small'}
                        />
                    ) : (
                        <Animated.View style={[rStyle]}>
                            <DropDownArrow
                                height={DROPDOWN_ICON_SIZE}
                                width={DROPDOWN_ICON_SIZE}
                            />
                        </Animated.View>
                    )}
                </View>
            </TouchableOpacity>
            {collapsed && (
                <FlatList
                    data={subCategoryData}
                    renderItem={renderItem}
                    ListHeaderComponent={() =>
                        showListHeader && <View style={styles.separator} />
                    }
                    contentContainerStyle={styles.listContainerStyle}
                    showsVerticalScrollIndicator={false}
                />
            )}
            {/* <View style={styles.separator} /> */}
        </View>
    );
};
CategoriesCard.propTypes = {
    category_name: PropTypes.string,
    category_id: PropTypes.number,
    subCategoryName: PropTypes.string,
};
export default CategoriesCard;

const styles = StyleSheet.create({
    cardContainer: {
        paddingVertical: V_PADDING,
    },
    rowcontainer: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
    },
    title: {
        ...fonts.quicksandMedium14,
        color: colors.black,
    },
    subCategoryText: {
        ...fonts.quicksandRegular14,
        color: colors.black,
        opacity: 0.8,
    },
    typesText: {
        ...fonts.quicksandRegular14,
        color: colors.black,
    },
    btn: {
        width: '100%',
    },
    separator: {
        borderBottomWidth: 0.4,
        borderBottomColor: colors.platinum,
        paddingBottom: V_PADDING,
    },
    listContainerStyle: {
        paddingHorizontal: spacing.SIDE_SPACING * 2,
    },
    headerContainer: {
        marginRight: widthToDp(2),
        flex: 1,
    },
});
