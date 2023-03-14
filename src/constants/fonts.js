import {widthToDp} from './Responsive';

const getFonts = (fontSize, fontFamily) => ({
    fontFamily,
    fontSize: Math.round(widthToDp(fontSize)),
});
// 1 px = 0.3
const fonts = {
    quicksandMedium14: getFonts(3.5, 'Quicksand-Medium'),
    quicksandRegular12: getFonts(3.2,'Quicksand-Regular'),
    quicksandRegular14: getFonts(3.8,'Quicksand-Regular'),
    quicksandRegular16: getFonts(4,'Quicksand-Regular'),
    quicksandRegular29: getFonts(7.5,'Quicksand-Regular'),
    quicksandMedium12: getFonts(3.2, 'Quicksand-Medium'),
    quicksandMedium10: getFonts(2.5, 'Quicksand-Medium'),
    quicksandBold10: getFonts(2.5, 'Quicksand-Bold'),
    quicksandBold12: getFonts(3, 'Quicksand-Bold'),
    quicksandBold14: getFonts(3.6, 'Quicksand-Bold'),
    quicksandBold16: getFonts(4, 'Quicksand-Bold'),
    quicksandMedium16: getFonts(4, 'Quicksand-Medium'),
    quicksandRegular11: getFonts(2.8,'Quicksand-Regular'),
    quicksandRegular9: getFonts(2.4,'Quicksand-Regular'),
    quicksandMedium18: getFonts(4.5, 'Quicksand-Medium'),
    quicksandMedium27: getFonts(7.5,'Quicksand-Medium'),
    quicksandMedium33: getFonts(8.5,'Quicksand-Medium'),

    // quicksandRegular14: getFonts(4,'Poppins-Regular'),
    // quicksandRegular10: getFonts(3,'Poppins-Regular'),
    // quicksandMedium14: getFonts(4,'Poppins-Medium'),
    // quicksandMedium18: getFonts(5,'Poppins-Medium'),
    // quicksandRegular11: getFonts(3.1,'Poppins-Regular'),
    // quicksandMedium16: getFonts(4.5,'Poppins-Medium'),
    // quicksandRegular16: getFonts(4.5,'Poppins-Regular'),
    // poppinsMedium22: getFonts(6,'Poppins-Medium'),
    // quicksandSemiBold20: getFonts(5,'Poppins-SemiBold'),
};


export default fonts;
