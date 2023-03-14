import BagTabIcon from '@assets/svg/BagTabIcon';
import CategoriesTabIcon from '@assets/svg/CategoriesTabIcon';
import HomeTabIcon from '@assets/svg/HomeTabIcon';
import MyProfileTabIcon from '@assets/svg/MyProfileTabIcon';
import WishListTabIcon from '@assets/svg/WishListTabIcon';

const getBottomTab = (id, screenName, label, Icon) => ({
    id,
    screenName,
    label,
    Icon,
});
const BottomTabData = [
    getBottomTab(1, 'Home', 'Home', HomeTabIcon),
    getBottomTab(2, 'Categories', 'Categories', CategoriesTabIcon),
    getBottomTab(3, 'WishList', 'WishList', WishListTabIcon),
    getBottomTab(4, 'MyBag', 'Bag', BagTabIcon),
    getBottomTab(5, 'Settings', 'Me', MyProfileTabIcon),
];

const guestAccess = {
    canUseWishlist: false,
    canuseMyBag: true,
    canCheckout: false,
};

export {BottomTabData, guestAccess};
