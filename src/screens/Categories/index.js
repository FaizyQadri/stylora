import {FlatList, StyleSheet, View} from 'react-native';
import React, {useEffect, useMemo, useState} from 'react';
import colors from '@constants/colors';
import TopBar from './components/TopBar';
import {createMaterialTopTabNavigator} from '@react-navigation/material-top-tabs';
import CategoriesList from './components/CategoriesList';
import CategoriesTabBar from '@components/Tabs/CategoriesTabBar';
import HomeServices from '@services/HomeServices';
import {useCancelToken} from 'src/utils/hooks/useCancelToken';
import {SUCCESS_CODE} from '@api/StatusCodes';
import {useLoader} from 'src/utils/hooks/useLoader';
import Loader from '@components/Animation/Loader';
import {useNavigation, useNavigationState} from '@react-navigation/native';
import BottomTabContext from 'src/context/BottomTabContext';
const Tab = createMaterialTopTabNavigator();

const Categories = props => {
    // eslint-disable-next-line react/prop-types
    const category_id = props.route?.params?.category?.id;
    const [superCategoryLoader, setSuperCategoryLoader] = useLoader('sup_cat');
    const [, setCategoryLoader] = useLoader('categories');
    const source = useCancelToken();
    const [tabs, setTabs] = useState([]);
    const navigation = useNavigation();
    const routes = useNavigationState(state => state.routes);
    const [activeTab, setActiveTab] = useState({});
    const showTabBar = tabs.length > 0;
    const requestTabChange = screen =>
        navigation.navigate('Categories', {screen});
    const onNavigationStateChange = () => {
        for (let route of routes) {
            if (route.name === 'Categories') {
                setActiveTab(tabs[route?.state?.index || 0]);
                break;
            }
        }
    };
    const fetchSuperCategories = async () => {
        setSuperCategoryLoader(true);
        try {
            // eslint-disable-next-line no-undef
            const formdata = new FormData();
            formdata.append('country_id', '1');
            const response = await HomeServices.super_category_listing(
                formdata,
                source,
            );
            if (response.data.success === SUCCESS_CODE) {
                const data = response.data.data.result;
                setTabs(data);
            }
        } catch (error) {
            console.log(error, 'from fetchCategories');
        }
        setSuperCategoryLoader(false);
    };
    const fetchCategories = async () => {
        setCategoryLoader(true);
        try {
            // eslint-disable-next-line no-undef
            const formdata = new FormData();
            formdata.append('country_id', '1');
            formdata.append('super_category_id', activeTab.id);
            const response = await HomeServices.category_list(formdata, source);
            const categories =
                response.data.success === SUCCESS_CODE
                    ? response.data.data.result
                    : [];
            const cloneTabs = [...tabs];
            for (let i in tabs) {
                if (tabs[i].id === activeTab.id) {
                    cloneTabs[i].categories = categories;
                    break;
                }
            }
            setTabs(cloneTabs);
        } catch (error) {
            console.log(error, 'from fetchCategories');
        }
        setCategoryLoader(false);
    };

    const setInitialTab = data => {
        if (!Array.isArray(data) || data.length < 1) return;
        if (!activeTab?.id && !category_id) return setActiveTab(data[0]);
        const category = data.find(item => item.id === category_id);
        if (!category) return;
        navigation.navigate('Categories', {
            screen: category.super_category_name,
        });
        setActiveTab(category);
    };

    const onMounted = () => {
        fetchSuperCategories();
    };

    const onRefresh = () => fetchCategories();
    useEffect(() => {
        setTimeout(() => {
            onMounted();
        }, 0);
    }, []);
    useEffect(() => {
        onNavigationStateChange();
    }, [routes]);

    useEffect(() => {
        if (!activeTab?.id) return;
        const selectedTabIndex = tabs.findIndex(tab => tab.id === activeTab.id);
        if (tabs[selectedTabIndex]?.categories) return;
        const debounce = setTimeout(() => {
            fetchCategories();
        }, 200);
        return () => clearTimeout(debounce);
    }, [activeTab?.id]);

    useEffect(() => {
        setInitialTab(tabs);
    }, [tabs, category_id]);

    const contextValue = useMemo(() => ({tabs, onRefresh}), [tabs]);
    return (
        <View style={styles.rootStyle}>
            {superCategoryLoader ? (
                <Loader />
            ) : (
                <BottomTabContext.Provider value={contextValue}>
                    {showTabBar ? (
                        <React.Fragment>
                            <TopBar />
                            <Tab.Navigator
                                tabBar={props => (
                                    <CategoriesTabBar
                                        {...props}
                                        data={tabs}
                                        activeTab={
                                            activeTab?.super_category_name
                                        }
                                        requestTabChange={requestTabChange}
                                    />
                                )}>
                                {tabs.map((item, index) => {
                                    return (
                                        <Tab.Screen
                                            key={item.id}
                                            name={item.super_category_name}
                                            component={CategoriesList}
                                            initialParams={{
                                                index,
                                            }}
                                        />
                                    );
                                })}
                            </Tab.Navigator>
                        </React.Fragment>
                    ) : (
                        <FlatList refreshing={false} onRefresh={onMounted} />
                    )}
                </BottomTabContext.Provider>
            )}
        </View>
    );
};

export default Categories;

const styles = StyleSheet.create({
    rootStyle: {
        flex: 1,
        backgroundColor: colors.white,
    },
    tabBarIndicatorStyle: {
        backgroundColor: colors.grey,
    },
});
