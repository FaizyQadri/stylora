import {heightToDp, widthToDp} from './Responsive';
// H stands for Horizontal
// V stands for Vertical
const spacing = {
    SIDE_SPACING: Math.round(widthToDp(4)),
    HOME_SECTION_H: Math.round(widthToDp(4)),
    HOME_BRAND_V: Math.round(heightToDp(1)),
    HOME_CATEGORY_ITEM_SPACING: Math.round(widthToDp(2)),
    HOME_CATEGORY_V: Math.round(heightToDp(2)),
    SECTION_HEADER_V: Math.round(heightToDp(1)),
    ICON_PADDING: Math.round(widthToDp(2)),
    PRODUCT_DETAIL_V: Math.round(heightToDp(1.2)),
    ORDER_DETAIL_V: Math.round(heightToDp(2)),
    ORDER_ITEM_V: Math.round(heightToDp(4)),
    TOP_SPACING: Math.round(heightToDp(4.1)),
    MY_BAG_ITEM_V_SPACING: Math.round(heightToDp(3)),
    DIALOGUE_BOX_V_SPACING: Math.round(heightToDp(3)),
};

export default spacing;
